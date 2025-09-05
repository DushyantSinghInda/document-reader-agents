# Document Reader

An intelligent document processing application that allows users to upload PDF documents and interact with them using AI-powered chat. Built with Next.js, Google Generative AI, and Qdrant vector database for semantic search and retrieval.

## 🚀 Features

- **PDF Upload & Processing**: Upload PDF documents with drag-and-drop support
- **AI-Powered Chat**: Ask questions about your uploaded documents using Google's Gemini AI
- **Vector Search**: Advanced semantic search using Qdrant vector database
- **Document Chunking**: Intelligent text splitting for better context retrieval
- **Real-time Responses**: Stream AI responses for better user experience

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 with React 19 and TypeScript
- **AI/ML**: Google Generative AI (Gemini), LangChain
- **Vector Database**: Qdrant
- **Styling**: Tailwind CSS
- **Document Processing**: PDF-parse, LangChain document loaders

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js 18+ installed
- Docker installed (for Qdrant database)
- Google AI API key (from [Google AI Studio](https://aistudio.google.com/))

## ⚡ Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/DushyantSinghInda/document-reader-agents.git
cd document-reader
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
```bash
# Copy the example environment file
cp .env.example .env

# Edit the .env file with your Google AI API key
# Get your API key from: https://aistudio.google.com/
```

### 4. Start the Qdrant database
```bash
docker compose -f docker-compose.db.yml up -d
```

### 5. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── ai/
│   │       ├── route.ts          # PDF upload and processing endpoint
│   │       └── chat/
│   │           └── route.ts      # Chat with documents endpoint
│   ├── chat/
│   │   └── page.tsx             # Chat interface
│   ├── page.tsx                 # Main upload page
│   └── layout.tsx               # Root layout
└── ...
```

## 🔧 Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Google AI API Configuration
GOOGLE_API_KEY=your_google_ai_api_key_here

# Qdrant Vector Database Configuration
QDRANT_URL=http://localhost:6333
QDRANT_COLLECTION_NAME=learning_langchain

# Next.js Configuration
NODE_ENV=development
```

## 🔗 API Endpoints

- `POST /api/ai` - Upload and process PDF documents
- `POST /api/ai/chat` - Chat with uploaded documents

## 🐳 Docker Services

The project uses Docker for the Qdrant vector database:

```yaml
# docker-compose.db.yml
services:
  qdrant:
   image: qdrant/qdrant
   ports: 
    - 6333:6333
```

## 🚀 Deployment

### Build for production
```bash
npm run build
npm start
```

### Using Docker
```bash
# Start all services
docker compose -f docker-compose.db.yml up -d

# Your app will be available at http://localhost:3000
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Google Generative AI](https://ai.google.dev/) - AI capabilities
- [LangChain](https://langchain.com/) - Document processing and AI orchestration
- [Qdrant](https://qdrant.tech/) - Vector database for semantic search
