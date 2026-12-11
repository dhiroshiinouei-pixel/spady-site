export const editorialRooms = [
  {
    id: 'line', href: '/line/', label: 'LINE部屋', tag: 'LINE公式アカウント',
    summary: '予約や再来店につなげるLINEの運用。エルメを使った導線づくりも。',
    image: '/home/crew-dots/lala.webp', color: '#d5f3dc',
  },
  {
    id: 'ai', href: '/ai/', label: 'AI部屋', tag: '生成AI・業務活用',
    summary: 'ChatGPTなどの新機能を、小さな会社の毎日の仕事でどう使うか。',
    image: '/home/crew-dots/dotto.svg', color: '#e7deff',
  },
  {
    id: 'recruitment', href: '/recruitment/', label: '採用部屋', tag: '採用サイト・SNS',
    summary: '仕事内容の伝え方から応募フォームまで。求職者が迷わない採用の工夫。',
    image: null, color: '#ffe5d9',
  },
] as const;

export type EditorialRoomId = typeof editorialRooms[number]['id'];
