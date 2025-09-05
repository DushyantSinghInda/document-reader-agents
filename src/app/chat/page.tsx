'use client'

import React, { useState } from 'react'

const ChatModel = () => {
    const [query, setQuery] = useState("");
    const [result, setResult] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setIsLoading(true);
        setError("");
        setResult("");

        try {
            const response = await fetch('/api/ai/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ query })
            });

            if (response.ok) {
                const res = await response.json();
                setResult(res.response.replace('```html', '').replace('```', ''));
            } else {
                setError('Failed to get response. Please try again.');
            }
        } catch (error) {
            console.error('Error while performing query', error);
            setError('An error occurred while processing your request.');
        } finally {
            setIsLoading(false);
        }
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e as any);
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
            <div className="container mx-auto px-4 py-8 max-w-4xl">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                        Document Chat Assistant
                    </h1>
                    <p className="text-gray-600 dark:text-gray-300">
                        Ask questions about your uploaded documents
                    </p>
                </div>

                {/* Chat Container */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
                    {/* Chat Messages Area */}
                    <div className="p-6 min-h-[400px] max-h-[600px] overflow-y-auto">
                        {result ? (
                            <div className="space-y-4">
                                <div className="flex justify-end">
                                    <div className="bg-blue-500 text-white rounded-2xl rounded-tr-md px-4 py-2 max-w-xs lg:max-w-md">
                                        {query}
                                    </div>
                                </div>
                                <div className="flex justify-start">
                                    <div className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-2xl rounded-tl-md px-4 py-2 max-w-xs lg:max-w-2xl">
                                        <div dangerouslySetInnerHTML={{ __html: result }} />
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
                                <div className="text-center">
                                    <div className="text-6xl mb-4">💬</div>
                                    <p>Start a conversation by asking a question about your document</p>
                                </div>
                            </div>
                        )}

                        {isLoading && (
                            <div className="flex justify-start mt-4">
                                <div className="bg-gray-100 dark:bg-gray-700 rounded-2xl rounded-tl-md px-4 py-2">
                                    <div className="flex space-x-1">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {error && (
                            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mt-4">
                                <div className="flex items-center">
                                    <div className="text-red-400 mr-2">⚠️</div>
                                    <p className="text-red-700 dark:text-red-400">{error}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input Area */}
                    <div className="border-t border-gray-200 dark:border-gray-700 p-4">
                        <form onSubmit={handleSubmit} className="flex space-x-4">
                            <div className="flex-1 relative">
                                <textarea
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    placeholder="Ask a question about your document..."
                                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                                    rows={1}
                                    disabled={isLoading}
                                />
                                <div className="absolute right-3 bottom-3 text-xs text-gray-400">
                                    Press Enter to send
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={isLoading || !query.trim()}
                                className="px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-xl font-medium transition-colors duration-200 flex items-center space-x-2"
                            >
                                {isLoading ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span>Sending...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Send</span>
                                        <span>→</span>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center mt-6 text-sm text-gray-500 dark:text-gray-400">
                    Upload a document first to start chatting with it
                </div>
            </div>
        </div>
    )
}

export default ChatModel