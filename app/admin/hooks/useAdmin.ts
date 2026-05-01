"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Post, User, Report } from "@/types";
import { authService } from "@/lib/services/authService";
import { postService } from "@/lib/services/postService";
import { userService } from "@/lib/services/userService";
import { reportService } from "@/lib/services/reportService";

export function useAdmin() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [tab, setTab] = useState("dashboard");
  const [isAllowed, setIsAllowed] = useState(false);
  const [postSearch, setPostSearch] = useState("");
  const [userSearch, setUserSearch] = useState("");
  const [userFilter, setUserFilter] = useState("all");
  const [reportSearch, setReportSearch] = useState("");

  useEffect(() => {
    const loginUser = authService.getCurrentUser();
    const allUsers = userService.getAll();
    if (!loginUser) { alert("로그인 후 이용할 수 있습니다."); router.push("/login"); return; }
    const currentUser = allUsers.find((u) => u.id === loginUser.id);
    const hasAdmin = allUsers.some((u) => u.level === 5);
    if (hasAdmin && (currentUser?.level || 1) !== 5) { alert("관리자 권한이 없습니다."); router.push("/"); return; }
    setPosts(postService.getAll());
    setUsers(allUsers);
    setReports(reportService.getAll());
    setIsAllowed(true);
  }, [router]);

  function refreshData() {
    setPosts(postService.getAll());
    setUsers(userService.getAll());
    setReports(reportService.getAll());
  }

  function handleLogout() { authService.logout(); window.location.href = "/"; }
  function approvePost(id: number) { postService.approve(String(id)); refreshData(); }
  function deletePost(id: number) { if (!confirm("게시글을 삭제할까요?")) return; postService.remove(String(id)); refreshData(); }
  function completeReport(reportId: number) { reportService.updateStatus(reportId, "처리완료"); refreshData(); }
  function deleteReportedPost(postId: string) {
    if (!confirm("신고된 게시글을 삭제할까요?")) return;
    postService.remove(postId);
    reports.filter((r) => r.postId === postId).forEach((r) => reportService.updateStatus(r.id, "게시글삭제완료"));
    refreshData();
  }
  function increaseLevel(userId: string) { userService.adjustLevel(userId, 1); refreshData(); }
  function decreaseLevel(userId: string) { userService.adjustLevel(userId, -1); refreshData(); }
  function toggleBlockUser(userId: string) { userService.toggleBlock(userId); refreshData(); }
  function deleteUser(userId: string) { if (!confirm("정말 이 회원을 삭제할까요?")) return; userService.remove(userId); refreshData(); }

  function getLevelName(level = 1) {
    const names: Record<number, string> = { 1: "레벨1 일반회원", 2: "레벨2 활동회원", 3: "레벨3 우수회원", 4: "레벨4 운영회원", 5: "레벨5 관리자" };
    return names[level] || "레벨1 일반회원";
  }
  function getPostTitle(postId: string) { return posts.find((p) => String(p.id) === postId)?.title || "삭제되었거나 찾을 수 없는 글"; }
  function getStatusBadge(status?: string) {
    if (status === "승인") return "bg-green-900 text-green-300 border-green-700";
    if (status === "정지") return "bg-red-900 text-red-300 border-red-700";
    if (status === "처리완료" || status === "게시글삭제완료") return "bg-gray-700 text-gray-300 border-gray-600";
    return "bg-yellow-900 text-yellow-300 border-yellow-700";
  }

  const pendingPosts = posts.filter((p) => p.status !== "승인");
  const blockedUsers = users.filter((u) => u.status === "정지");

  const pendingReports = reports
    .filter((r) => r.status !== "처리완료" && r.status !== "게시글삭제완료")
    .filter((r) => { const t = getPostTitle(r.postId); return t.includes(reportSearch) || r.reason.includes(reportSearch) || r.reporter.includes(reportSearch); })
    .sort((a, b) => b.id - a.id);

  const completedReports = reports
    .filter((r) => r.status === "처리완료" || r.status === "게시글삭제완료")
    .filter((r) => { const t = getPostTitle(r.postId); return t.includes(reportSearch) || r.reason.includes(reportSearch) || r.reporter.includes(reportSearch); })
    .sort((a, b) => b.id - a.id);

  const filteredPosts = useMemo(() => posts.filter((p) => p.title.includes(postSearch) || p.content.includes(postSearch) || (p.nickname || "").includes(postSearch)), [posts, postSearch]);
  const filteredUsers = useMemo(() => users.filter((u) => {
    const matchSearch = u.id.includes(userSearch) || (u.name || "").includes(userSearch) || (u.nickname || "").includes(userSearch) || (u.phone || "").includes(userSearch);
    const matchFilter = userFilter === "all" || (userFilter === "blocked" && u.status === "정지") || (userFilter === "normal" && u.status !== "정지") || String(u.level || 1) === userFilter;
    return matchSearch && matchFilter;
  }), [users, userSearch, userFilter]);

  return {
    tab, setTab, isAllowed, posts, users, reports,
    postSearch, setPostSearch, userSearch, setUserSearch, userFilter, setUserFilter, reportSearch, setReportSearch,
    pendingPosts, blockedUsers, pendingReports, completedReports, filteredPosts, filteredUsers,
    handleLogout, approvePost, deletePost, completeReport, deleteReportedPost, increaseLevel, decreaseLevel, toggleBlockUser, deleteUser,
    getLevelName, getPostTitle, getStatusBadge,
  };
}
