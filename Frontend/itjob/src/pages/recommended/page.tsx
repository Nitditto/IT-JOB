import { useEffect } from "react";
import { Link } from "react-router";
import { RecommendedJobs } from "@/components/section/RecommendedJobs";
import { PageHero } from "@/components/layout/PageHero";
import { useAuth } from "@/context/AuthContext";

export default function RecommendedPage() {
  const { user } = useAuth();

  useEffect(() => {
    document.title = "Việc làm phù hợp | IT.JOB";
  }, []);

  const isCandidate = user?.role === "ROLE_USER";

  return (
    <div className="min-h-screen bg-background">
      <PageHero title="Việc làm phù hợp với bạn" description="Gợi ý dựa trên hồ sơ và kỹ năng bạn đã cập nhật." />
      {isCandidate ? (
        <RecommendedJobs />
      ) : (
        <div className="container py-16 text-center">
          <p className="mx-auto max-w-md text-slate-600">
            {user ? "Gợi ý việc làm dành cho tài khoản ứng viên." : "Đăng nhập bằng tài khoản ứng viên để xem các việc làm phù hợp với hồ sơ của bạn."}
          </p>
          <Link to={user ? "/search" : "/login"} className="mt-6 inline-flex rounded-full bg-indigo-600 px-6 py-2.5 font-semibold text-white hover:bg-indigo-700">
            {user ? "Tìm việc làm" : "Đăng nhập"}
          </Link>
        </div>
      )}
    </div>
  );
}
