// lib/api.ts

// ポケモンの名前と言語ID
interface PokemonName {
  name: string;
  language: {
    name: string;
    url: string;
  };
}

// 取得したいデータ型を定義
export interface PokemonData {
  japaneseName: string;
  englishName: string;
  spriteUrl: string; // 画像URL
}

// ポケモンIDを指定してデータを取得する関数
export async function fetchPokemonData(id: number): Promise<PokemonData> {
  // 1. ポケモンの基本情報と名前を取得
  const speciesRes = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}/`);
  const speciesData = await speciesRes.json();

  // 2. 名前のリストから英語名と日本語名を抽出
  const names: PokemonName[] = speciesData.names;
  const japaneseName = names.find(n => n.language.name === 'ja')?.name || '不明';
  const englishName = names.find(n => n.language.name === 'en')?.name || 'Unknown';

  // 3. 画像URLを取得するために、別のAPIエンドポイントを叩く
  const pokemonRes = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}/`);
  const pokemonData = await pokemonRes.json();
  const spriteUrl = pokemonData.sprites.front_default;

  return { japaneseName, englishName, spriteUrl };
}