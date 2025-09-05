import { GoogleGenAI } from "@google/genai";
import { QdrantVectorStore } from "@langchain/qdrant";
import { ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
    try {
        const { query } = await request.json();
        if (!query) {
            return NextResponse.json({ error: "Query is required" }, { status: 400 });
        }

        // 1. **Robust Embedding Initialization**: Ensure API key is set.
        const apiKey = process.env.GOOGLE_API_KEY;
        if (!apiKey) {
            throw new Error("GOOGLE_API_KEY environment variable not set.");
        }
        const embeddings = new GoogleGenerativeAIEmbeddings({ apiKey });

        // 2. **Connect to Existing Vector Store**: Use `fromExistingCollection`
        const retriever = await QdrantVectorStore.fromExistingCollection(
            embeddings,
            {
                url: 'http://localhost:6333',
                collectionName: 'learning_langchain'
            }
        );

        // 3. **Improved Retrieval**: Get the raw Documents, not just the content.
        // This preserves metadata which can be useful later.
        const retrievedDocs = await retriever.similaritySearch(query, 5); // Fetch top 5 relevant documents

        // 4. **Format Retrieved Data for the Prompt**:
        // Create a cleaner, more structured string from the retrieved documents.
        const context = retrievedDocs.map(doc => doc.pageContent).join("\n\n---\n\n");

        // 5. **Enhanced Prompting**: Create a more detailed and structured prompt.
        const enhancedPrompt = `
            You are a highly responsible and professional assistant.  
            Use the provided context data to answer the user's query.  

            Instructions for your response:  
            - Always provide your answer based ONLY on the information given in the "Context Data" section.  
            - Never invent or assume information outside the provided context.
            - Never give the partial answers.
            - Structure your response clearly with headings, bullet points, or steps if appropriate and in HTML format.
            - CSS Classes will be of tailwind so that the content look rich and attractive.
            - Color show be according to the dark theme.

            User's Query: ${query}  

            Context Data:  
            ${context}  
        `;

        // 6. **Generate Content with Gemini**:
        const ai = new GoogleGenAI({ apiKey });
        const response = await ai.models.generateContent({
            model: 'gemini-1.5-flash-latest',
            contents: enhancedPrompt
        }); // Use a specific, latest model. 'gemini-2.5-pro' is not a standard model name.

        // const result = await model.generateContent(enhancedPrompt);
        const responseText = response.text;

        return NextResponse.json({
            status: true,
            query,
            retrievedDocs,
            response: responseText
        });
    } catch (error: any) {
        console.error("An error occurred during the request:", error);
        return NextResponse.json({
            status: false,
            error: error.message
        }, { status: 500 });
    }
}