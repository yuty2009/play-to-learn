// Project folders match the public GitHub Pages paths and local submodules.
const projects = [
  {
    folder: 'science-isles',
    title: '科学奇屿',
    english: 'Science Isles',
    games: [
      {folder:'physics', subject:'物理', title:'物理奇航', grades:'八、九年级', levels:92, key:'physics-voyage-v1', color:'#ffcb51', story:'修好帆船的桅杆，去海岛探索力、光和电。'},
      {folder:'chemistry', subject:'化学', title:'化学奇境', grades:'九年级', levels:47, key:'chem-quest-v1', color:'#c5afff', story:'登上云岛，找找化学反应留下的线索。'},
      {folder:'biology', subject:'生物', title:'生命奇旅', grades:'七、八年级', levels:72, key:'bio-quest-v1', color:'#86dfa9', story:'跟着小熊猫走进雨林，观察生命的奥秘。'}
    ]
  },
  {
    folder:'chrono-atlas', title:'时空奇旅', english:'Chrono Atlas',
    games:[
      {folder:'history', subject:'历史', title:'历史长河', grades:'七至九年级', levels:32, key:'chrono-atlas.history.v1', art:'svg', color:'#ffbc76', story:'沿丝绸之路听驼铃，跟随远洋船队走进世界史。'},
      {folder:'geography', subject:'地理', title:'地理探险', grades:'七、八年级', levels:32, key:'chrono-atlas.geography.v1', art:'svg', color:'#7dd6cc', story:'追踪黄河的泥沙，翻越安第斯山，解开地图上的谜题。'}
    ]
  },
  {
    folder:'math-kingdom', title:'数学王国', english:'Math Kingdom',
    games:[
      {folder:'primary',subject:'小学数学',title:'数字奇境',grades:'一至六年级',levels:36,key:'math-kingdom.primary.v1',art:'svg',color:'#ffce55',story:'移动果子凑成十，剪拼三角帆，找出圆饼里的面积秘密。'},
      {folder:'junior',subject:'初中数学',title:'代数与几何城',grades:'七至九年级',levels:18,key:'math-kingdom.junior.v1',art:'svg',color:'#bcb4ff',story:'让天平保持平衡，寻找抛物线的顶点，借影子量塔高。'}
    ]
  }
]
