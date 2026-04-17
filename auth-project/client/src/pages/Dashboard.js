import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    const fetchData = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/protected",
          {
            headers: {
              Authorization: token
            }
          }
        );

        console.log("Protected Data:", res.data);

      } catch (err) {
        navigate("/");
      }
    };

    fetchData();
  }, []);

  return (
  <div className="container">
    <div className="card">
      <h2>Welcome 🎉</h2>
      <p>You are logged in successfully</p>

      <button onClick={() => {
        localStorage.removeItem("token");
        navigate("/");
      }}>
        Logout
      </button>
    </div>
  </div>
);
}

export default Dashboard;