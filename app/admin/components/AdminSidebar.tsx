type Props = {
  tab: string;
  setTab: (tab: string) => void;
  pendingPostsCount: number;
  usersCount: number;
  pendingReportsCount: number;
  onLogout: () => void;
};

export default function AdminSidebar({ tab, setTab, pendingPostsCount, usersCount, pendingReportsCount, onLogout }: Props) {
  const menus = [
    ["dashboard", "대시보드"],
    ["posts", `게시글 관리 (${pendingPostsCount})`],
    ["users", `회원 관리 (${usersCount})`],
    ["reports", `신고 관리 (${pendingReportsCount})`],
  ];

  return (
    <aside className="w-64 bg-gray-900 border-r border-gray-700 p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">관리자 페이지</h1>
        <p className="text-sm text-gray-400 mb-4">게시글, 회원, 신고를 관리합니다.</p>
        <button onClick={onLogout} className="w-full px-4 py-2 bg-red-600 rounded hover:bg-red-500">로그아웃</button>
      </div>
      <div className="space-y-3">
        {menus.map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)}
            className={`block w-full text-left px-4 py-3 rounded ${tab === key ? "bg-blue-600" : "bg-gray-800 hover:bg-gray-700"}`}>
            {label}
          </button>
        ))}
      </div>
    </aside>
  );
}
