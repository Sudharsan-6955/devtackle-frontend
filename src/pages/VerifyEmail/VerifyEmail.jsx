import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { verifyEmailApi } from "../../api/auth.api";

function VerifyEmail() {
  const { token } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const verify = async () => {
      try {
        await verifyEmailApi(token);

        alert("Email verified successfully!");

        navigate("/login");
      } catch (err) {
        alert(err.response?.data?.message || "Verification failed");
      }
    };

    verify();
  }, [token, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <h2 className="text-xl font-bold">
        Verifying your email...
      </h2>
    </div>
  );
}

export default VerifyEmail;