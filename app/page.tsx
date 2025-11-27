// app/page.tsx
'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { fetchPokemonData, PokemonData } from '@/lib/api';

// メッセージの型定義
interface Message {
  id: number;
  text: string;
  sender: 'user' | 'pokemon';
}

// ... (PokemonData, initialData の定義はそのまま残す) ...

const initialData: PokemonData = {
  japaneseName: 'ロード中',
  englishName: 'Loading',
  spriteUrl: 'https://via.placeholder.com/150',
};

const POKEMON_ID = 25; // ピカチュウ

export default function HomePage() {
  const [pokemonData, setPokemonData] = useState<PokemonData>(initialData);
  const [isLoading, setIsLoading] = useState(true);
  const [language, setLanguage] = useState<'en' | 'ja'>('ja');
  
  // *** 新しい状態を追加 ***
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState(''); 
  // ***********************

  // ... (useEffect によるデータ取得ロジックはそのまま残す) ...
  useEffect(() => {
    // ... (前回のfetchPokemonDataのロジック) ...
    const loadData = async () => {
        try {
            const data = await fetchPokemonData(POKEMON_ID);
            setPokemonData(data);
            // 初期メッセージを追加
            setMessages([
                { id: Date.now(), text: language === 'ja' ? `${data.japaneseName}「やあ！英語で話そう！」` : `${data.englishName} "Hello! Let's speak English!"`, sender: 'pokemon' }
            ]);
        } catch (error) {
            console.error("APIデータの取得に失敗しました:", error);
        } finally {
            setIsLoading(false);
        }
    };
    loadData();
  }, []);


  const displayName = language === 'ja' ? pokemonData.japaneseName : pokemonData.englishName;
  const toggleLanguage = () => {
    setLanguage(prevLang => (prevLang === 'ja' ? 'en' : 'ja'));
  };

  // *** メッセージ送信ロジック（AI連携前）***
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === '') return;

    // 1. ユーザーメッセージを履歴に追加
    const userMessage: Message = {
      id: Date.now(),
      text: input,
      sender: 'user',
    };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    
    // 2. 入力フォームをクリア
    setInput('');
    
    // 3. (AI連携のフェーズでここにAIの応答取得ロジックを追加します)
    // ここではデモとしてポケモンからの簡単な応答を追加
    const mockResponse: Message = {
        id: Date.now() + 1,
        text: `(AI応答待ち): You said "${input}". I understood! Let's continue.`,
        sender: 'pokemon',
    };
    // ユーザーメッセージの直後にモック応答を追加
    setTimeout(() => {
        setMessages((prevMessages) => [...prevMessages, mockResponse]);
    }, 500); // 応答遅延の演出
  };
  // ********************************************

  return (
    <main className="flex flex-col min-h-screen items-center p-8 bg-gray-900 text-white">
      <h1 className="text-4xl font-bold mb-4">ポケモン英会話</h1>

      {/* ポケモン情報と切り替えボタン */}
      <div className="flex justify-between items-center w-full max-w-xl mb-6 p-4 border border-gray-700 rounded-lg">
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <div className="flex items-center">
            <Image 
              src={pokemonData.spriteUrl} 
              alt={pokemonData.englishName} 
              width={80} 
              height={80} 
              className="image-rendering-crisp-edges mr-4"
            />
            <h2 className="text-2xl font-extrabold">{displayName}</h2>
          </div>
        )}
        <button
          onClick={toggleLanguage}
          className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-semibold transition-colors"
        >
          言語UI: {language === 'ja' ? 'EN' : 'JP'}
        </button>
      </div>

      {/* === チャット履歴エリア === */}
      <div className="flex-1 w-full max-w-xl overflow-y-auto bg-gray-800 p-4 rounded-lg shadow-inner mb-4 h-[50vh]">
        {messages.map((message) => (
          <div 
            key={message.id} 
            className={`flex mb-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[75%] p-3 rounded-xl shadow-md ${
                message.sender === 'user'
                  ? 'bg-green-600 text-white rounded-br-none' // ユーザー側
                  : 'bg-gray-700 text-white rounded-bl-none' // ポケモン側
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}
        {/* スクロールを最下部に維持するための要素（実装の簡略化のため一旦省略） */}
      </div>
      {/* ======================= */}

      {/* === 入力フォーム === */}
      <form onSubmit={handleSendMessage} className="w-full max-w-xl flex">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 p-3 rounded-l-lg border-2 border-gray-700 focus:border-blue-500 bg-gray-700 text-white outline-none"
          placeholder="英語で話しかけてみよう..."
          disabled={isLoading}
        />
        <button
          type="submit"
          className="p-3 bg-red-600 hover:bg-red-700 rounded-r-lg font-semibold disabled:bg-red-900 transition-colors"
          disabled={isLoading}
        >
          送信
        </button>
      </form>
      {/* ======================= */}

    </main>
  );
}