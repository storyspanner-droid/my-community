"use client";

import { useAdmin } from "./hooks/useAdmin";
import AdminSidebar from "./components/AdminSidebar";
import { DashboardCard, EmptyMessage } from "./components/AdminUI";

export default function AdminPage() {
  const {
    tab, setTab, isAllowed,
    users, reports,
    postSearch, setPostSearch, userSearch, setUserSearch, userFilter, setUserFilter, reportSearch, setReportSearch,
    pendingPosts, blockedUsers, pendingReports, completedReports, filteredPosts, filteredUsers,
    handleLogout, approvePost, deletePost, completeReport, deleteReportedPost, increaseLevel, decreaseLevel, toggleBlockUser, deleteUser,
    getLevelName, getPostTitle, getStatusBadge,
  } = useAdmin();

  if (!isAllowed) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="bg-gray-900 border border-gray-700 px-8 py-6 rounded-xl">권한 확인 중입니다.</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-950 text-white">
      <AdminSidebar
        tab={tab} setTab={setTab}
        pendingPostsCount={pendingPosts.length}
        usersCount={users.length}
        pendingReportsCount={pendingReports.length}
        onLogout={handleLogout}
      />

      <main className="flex-1 p-10">
        {tab === "dashboard" && (
          <section>
            <h2 className="text-3xl font-bold mb-2">대시보드</h2>
            <p className="text-gray-400 mb-8">현재 커뮤니티 운영 상태를 한눈에 확인합니다.</p>
            <div className="grid grid-cols-4 gap-5 mb-8">
              <DashboardCard title="총 회원 수" value={users.length} />
              <DashboardCard title="정지 회원" value={blockedUsers.length} />
              <DashboardCard title="총 게시글 수" value={filteredPosts.length} />
              <DashboardCard title="승인 대기 게시글" value={pendingPosts.length} />
              <DashboardCard title="전체 신고" value={reports.length} />
              <DashboardCard title="처리 대기 신고" value={pendingReports.length} />
              <DashboardCard title="처리 완료 신고" value={completedReports.length} />
              <DashboardCard title="관리자 수" value={users.filter((u) => u.level === 5).length} />
            </div>
            <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">운영 체크</h3>
              <div className="space-y-2 text-gray-300">
                <p>승인 대기 게시글: {pendingPosts.length}건</p>
                <p>처리 대기 신고: {pendingReports.length}건</p>
                <p>정지 회원: {blockedUsers.length}명</p>
              </div>
            </div>
          </section>
        )}

        {tab === "posts" && (
          <section>
            <h2 className="text-3xl font-bold mb-2">게시글 관리</h2>
            <p className="text-gray-400 mb-6">게시글 승인 여부와 삭제 처리를 관리합니다.</p>
            <input value={postSearch} onChange={(e) => setPostSearch(e.target.value)} placeholder="제목, 내용, 작성자로 검색"
              className="w-full mb-6 px-4 py-3 bg-gray-900 border border-gray-700 rounded outline-none" />
            <div className="space-y-4">
              {filteredPosts.length === 0 ? <EmptyMessage text="게시글이 없습니다." /> : filteredPosts.map((post) => (
                <div key={post.id} className="bg-gray-900 border border-gray-700 p-5 rounded-xl">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="text-sm text-blue-400 mb-1">작성자: {post.nickname || "알 수 없음"}</div>
                      <div className="font-bold text-xl">{post.title}</div>
                    </div>
                    <span className={`text-xs border px-3 py-1 rounded-full ${getStatusBadge(post.status)}`}>{post.status || "대기"}</span>
                  </div>
                  <div className="text-gray-300 mb-4 whitespace-pre-wrap">{post.content}</div>
                  <div>
                    {post.status !== "승인" && (
                      <button onClick={() => approvePost(post.id)} className="mr-2 px-4 py-2 bg-green-600 rounded hover:bg-green-500">승인</button>
                    )}
                    <button onClick={() => deletePost(post.id)} className="px-4 py-2 bg-red-600 rounded hover:bg-red-500">삭제</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === "users" && (
          <section>
            <h2 className="text-3xl font-bold mb-2">회원 관리</h2>
            <p className="text-gray-400 mb-6">회원 등급, 정지 상태, 기본 정보를 관리합니다.</p>
            <div className="flex gap-3 mb-6">
              <input value={userSearch} onChange={(e) => setUserSearch(e.target.value)} placeholder="아이디, 이름, 닉네임, 전화번호 검색"
                className="flex-1 px-4 py-3 bg-gray-900 border border-gray-700 rounded outline-none" />
              <select value={userFilter} onChange={(e) => setUserFilter(e.target.value)} className="px-4 py-3 bg-gray-900 border border-gray-700 rounded outline-none">
                <option value="all">전체</option>
                <option value="normal">정상 회원</option>
                <option value="blocked">정지 회원</option>
                {[1,2,3,4,5].map((l) => <option key={l} value={String(l)}>레벨{l}{l===5?" 관리자":""}</option>)}
              </select>
            </div>
            <div className="overflow-x-auto bg-gray-900 border border-gray-700 rounded-xl">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-gray-800 text-left">
                    {["번호","아이디","레벨","생년월일","전화번호","이름","닉네임","상태","관리"].map((h) => (
                      <th key={h} className="border border-gray-700 px-3 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.length === 0 ? (
                    <tr><td colSpan={9} className="text-center py-8 text-gray-400">회원 정보가 없습니다.</td></tr>
                  ) : filteredUsers.map((user, index) => (
                    <tr key={user.id} className="hover:bg-gray-800">
                      <td className="border border-gray-700 px-3 py-3">{index + 1}</td>
                      <td className="border border-gray-700 px-3 py-3">{user.id}</td>
                      <td className="border border-gray-700 px-3 py-3">
                        <div className="mb-2">{getLevelName(user.level)}</div>
                        <button onClick={() => decreaseLevel(user.id)} className="mr-1 px-2 py-1 bg-gray-700 rounded hover:bg-gray-600">-1</button>
                        <button onClick={() => increaseLevel(user.id)} className="px-2 py-1 bg-blue-600 rounded hover:bg-blue-500">+1</button>
                      </td>
                      <td className="border border-gray-700 px-3 py-3">{user.birth || "-"}</td>
                      <td className="border border-gray-700 px-3 py-3">{user.phone || "-"}</td>
                      <td className="border border-gray-700 px-3 py-3">{user.name || "-"}</td>
                      <td className="border border-gray-700 px-3 py-3">{user.nickname || "-"}</td>
                      <td className="border border-gray-700 px-3 py-3">
                        <span className={`text-xs border px-3 py-1 rounded-full ${getStatusBadge(user.status)}`}>
                          {user.status === "정지" ? "정지" : "정상"}
                        </span>
                      </td>
                      <td className="border border-gray-700 px-3 py-3">
                        <button onClick={() => toggleBlockUser(user.id)} className="mr-2 px-3 py-1 bg-yellow-600 rounded hover:bg-yellow-500">
                          {user.status === "정지" ? "정지해제" : "정지"}
                        </button>
                        <button onClick={() => deleteUser(user.id)} className="px-3 py-1 bg-red-600 rounded hover:bg-red-500">삭제</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {tab === "reports" && (
          <section>
            <h2 className="text-3xl font-bold mb-2">신고 관리</h2>
            <p className="text-gray-400 mb-6">신고 대기와 처리 완료 내역을 분리해서 관리합니다.</p>
            <input value={reportSearch} onChange={(e) => setReportSearch(e.target.value)} placeholder="신고자, 신고 사유, 게시글 제목 검색"
              className="w-full mb-6 px-4 py-3 bg-gray-900 border border-gray-700 rounded outline-none" />

            <h3 className="text-xl font-bold mb-4 text-red-400">신고 대기 ({pendingReports.length})</h3>
            {pendingReports.length === 0 ? <EmptyMessage text="신고 대기 내역이 없습니다." /> : (
              <div className="space-y-4 mb-10">
                {pendingReports.map((report) => (
                  <div key={report.id} className="bg-gray-900 border border-red-800 p-5 rounded-xl">
                    <div className="flex justify-between mb-2">
                      <div className="text-sm text-red-400">신고자: {report.reporter}</div>
                      <span className="text-xs border px-3 py-1 rounded-full bg-red-900 text-red-300 border-red-700">처리 대기</span>
                    </div>
                    <div className="font-bold text-xl mb-2">신고된 글: {getPostTitle(report.postId)}</div>
                    <div className="text-gray-300 mb-2">신고 사유: {report.reason}</div>
                    <div className="text-sm text-gray-500 mb-4">신고 시간: {new Date(report.createdAt).toLocaleString()}</div>
                    <button onClick={() => deleteReportedPost(report.postId)} className="mr-2 px-4 py-2 bg-red-600 rounded hover:bg-red-500">게시글 삭제</button>
                    <button onClick={() => completeReport(report.id)} className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600">신고 처리완료</button>
                  </div>
                ))}
              </div>
            )}

            <h3 className="text-xl font-bold mb-4 text-gray-400">처리 완료 ({completedReports.length})</h3>
            {completedReports.length === 0 ? <EmptyMessage text="처리된 신고 내역이 없습니다." /> : (
              <div className="space-y-4">
                {completedReports.map((report) => (
                  <div key={report.id} className="bg-gray-800 border border-gray-700 p-5 rounded-xl opacity-80">
                    <div className="flex justify-between mb-2">
                      <div className="text-sm">신고자: {report.reporter}</div>
                      <span className={`text-xs border px-3 py-1 rounded-full ${getStatusBadge(report.status)}`}>{report.status}</span>
                    </div>
                    <div className="font-bold mb-2">신고된 글: {getPostTitle(report.postId)}</div>
                    <div className="mb-2">사유: {report.reason}</div>
                    <div className="text-sm text-gray-500">{new Date(report.createdAt).toLocaleString()}</div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}