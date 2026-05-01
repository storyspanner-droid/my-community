import { Comment } from "@/types";

type Props = {
  comments: Comment[];
  commentText: string;
  setCommentText: (v: string) => void;
  userId: string | null;
  onAdd: () => void;
  onBack: () => void;
};

export default function CommentSection({ comments, commentText, setCommentText, userId, onAdd, onBack }: Props) {
  return (
    <div className="p-6">
      <h2 className="font-bold mb-4">댓글</h2>

      <div className="space-y-3 mb-5">
        {comments.map((item) => (
          <div key={item.id} className="bg-black rounded-xl p-3 border border-gray-800">
            <div className="text-sm text-blue-400 mb-1">{item.userId}</div>
            <p className="text-gray-200">{item.content}</p>
          </div>
        ))}
      </div>

      <textarea
        placeholder={userId ? "댓글을 입력하세요" : "로그인 후 댓글을 작성할 수 있습니다"}
        value={commentText}
        onChange={(e) => setCommentText(e.target.value)}
        disabled={!userId}
        className="w-full h-24 bg-black border border-gray-700 rounded-xl p-3 text-white resize-none"
      />

      <div className="flex gap-3 mt-3">
        <button onClick={onAdd} className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-500">댓글 작성</button>
        <button onClick={onBack} className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600">뒤로가기</button>
      </div>
    </div>
  );
}
