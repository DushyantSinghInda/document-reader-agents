import { GoogleGenAI } from "@google/genai";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { QdrantVectorStore } from "@langchain/qdrant";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const file = formData.get('file') as File;
        if (!file) {
            return NextResponse.json({
                errorCode: 2,
                message: "No file provided"
            }, { status: 400 });
        }

        const fileBuffer = await file.arrayBuffer();
        const fileBlob = new Blob([fileBuffer], { type: file.type });

        const loader = new PDFLoader(fileBlob);
        const docs = await loader.load();

        const splitter = new RecursiveCharacterTextSplitter({
            chunkSize: 1000,
            chunkOverlap: 200
        });
        const splitDocs = await splitter.splitDocuments(docs)

        // const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY })
        // const response = await ai.models.embedContent({
        //     model: 'gemini-embedding-001',
        //     contents: splitDocs.map(doc => ({ text: doc.pageContent })),
        // });
        const embeddings = new GoogleGenerativeAIEmbeddings({ apiKey: process.env.GOOGLE_API_KEY });
        const vectorStore = await QdrantVectorStore.fromDocuments(
            splitDocs,
            embeddings,
            {
                url: 'http://localhost:6333',
                collectionName: 'learning_langchain'
            }
        )

        const output = await vectorStore.addDocuments(splitDocs)

        return NextResponse.json({
            status: true,
            docs,
            splitDocs,
            vectorStore,
            output
        })
    } catch (error) {
        console.error(error)
        return NextResponse.json({
            errorCode: 1,
            message: "Something went wrong"
        })
    }
}