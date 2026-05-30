import { useState } from "react";
import axios from "axios";

// =====================================
// RECHARTS IMPORTS
// =====================================

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  LineChart,
  Line
} from "recharts";

/*
========================================================
YOUTUBE ANALYTICS DASHBOARD
--------------------------------------------------------
NEW FEATURES ADDED:
✔ Working Filters
✔ Sort Filter
✔ Time Filter
✔ Video Type Filter
✔ Fixed Recharts Width Error
✔ Better Chart Rendering
✔ Professional UI
========================================================
*/

function App() {

  // =====================================
  // STATES
  // =====================================

  const [query, setQuery] = useState("");

  const [results, setResults] = useState([]);

  const [channelData, setChannelData] = useState([]);

  const [videoData, setVideoData] = useState([]);

  const [loading, setLoading] = useState(false);

  // =====================================
  // FILTER STATES
  // =====================================

  // Sort videos by
  const [sortFilter, setSortFilter] = useState("views");

  // Time filter
  const [timeFilter, setTimeFilter] = useState("all");

  // Video type
  const [videoType, setVideoType] = useState("all");

  // =====================================
  // SEARCH CHANNEL
  // =====================================

  const searchChannel = async () => {

    if (!query) return;

    try {

      setLoading(true);

      const res = await axios.get(
        `http://127.0.0.1:8000/search?query=${query}`
      );

      setResults(res.data);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);
    }
  };

  // =====================================
  // GET ANALYTICS
  // =====================================

  const getAnalytics = async (channelName, channelId) => {

    try {

      // CHANNEL DATA
      const matrixRes = await axios.get(
        `http://127.0.0.1:8000/matrix?names=${channelName}`
      );

      setChannelData(matrixRes.data);

      // VIDEO DATA
      const videoRes = await axios.get(
        `http://127.0.0.1:8000/videos?channel_id=${channelId}`
      );

      setVideoData(videoRes.data);

      setResults([]);

    } catch (err) {

      console.log(err);
    }
  };

  // =====================================
  // FILTER LOGIC
  // =====================================

  let filteredVideos = [...videoData];

  // -------------------------------------
  // TIME FILTER
  // -------------------------------------

  if (timeFilter !== "all") {

    const now = new Date();

    filteredVideos = filteredVideos.filter((video) => {

      const publishDate = new Date(video.publishedAt);

      const diffDays =
        (now - publishDate) / (1000 * 60 * 60 * 24);

      if (timeFilter === "7d") return diffDays <= 7;

      if (timeFilter === "30d") return diffDays <= 30;

      if (timeFilter === "90d") return diffDays <= 90;

      if (timeFilter === "1y") return diffDays <= 365;

      return true;
    });
  }

  // -------------------------------------
  // VIDEO TYPE FILTER
  // -------------------------------------

  if (videoType !== "all") {

    filteredVideos = filteredVideos.filter((video) => {

      // Example logic:
      // Shorts = title contains #shorts

      if (videoType === "shorts") {

        return (
          video.title.toLowerCase().includes("#shorts")
        );
      }

      if (videoType === "long") {

        return !video.title
          .toLowerCase()
          .includes("#shorts");
      }

      return true;
    });
  }

  // -------------------------------------
  // SORT FILTER
  // -------------------------------------

  filteredVideos.sort((a, b) => {

    return b[sortFilter] - a[sortFilter];
  });

  // =====================================
  // ENGAGEMENT DATA
  // =====================================

  const engagementData = filteredVideos.map((video) => ({

    title: video.title.substring(0, 18) + "...",

    engagement: (
      ((video.likes + video.comments) / video.views) * 100
    ).toFixed(2)
  }));

  // =====================================
  // MAIN UI
  // =====================================

  return (

    <div
      style={{
        display: "flex",
        background: "#0f172a",
        color: "white",
        minHeight: "100vh",
        fontFamily: "Arial"
      }}
    >

      {/* ===================================== */}
      {/* SIDEBAR */}
      {/* ===================================== */}

      <div
        style={{
          width: "260px",
          background: "linear-gradient(180deg, #111827, #0f172a)",
          borderRight: "1px solid #334155",
          padding: "25px 20px",
          position: "fixed",
          top: 0,
          left: 0,
          height: "100vh",
          overflowY: "auto"
        }}
      >

        <h1
          style={{
            color: "#ffffff",
            marginBottom: "40px"
          }}
        >
          📊 YT Dashboard
        </h1>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px"
          }}
        >

          <a href="#dashboard" style={sidebarButton}>
            🏠 Dashboard
          </a>

          <a href="#channel" style={sidebarButton}>
            📈 Channel Analytics
          </a>

          <a href="#videos" style={sidebarButton}>
            🎥 Video Analytics
          </a>

          <a href="#charts" style={sidebarButton}>
            📊 Charts
          </a>

          <a href="#engagement" style={sidebarButton}>
            🚀 Engagement
          </a>

        </div>

      </div>

      {/* ===================================== */}
      {/* MAIN CONTENT */}
      {/* ===================================== */}

      <div
        style={{
          marginLeft: "280px",
          width: "100%",
          padding: "30px"
        }}
      >

        {/* ===================================== */}
        {/* TITLE */}
        {/* ===================================== */}

        <div id="dashboard">

          <h1
            style={{
              textAlign: "center",
              fontSize: "42px",
              marginBottom: "40px"
            }}
          >
            🎬 YouTube Analytics Dashboard
          </h1>

        </div>

        {/* ===================================== */}
        {/* SEARCH */}
        {/* ===================================== */}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "15px",
            flexWrap: "wrap",
            marginBottom: "40px"
          }}
        >

          <input
            type="text"
            placeholder="Search YouTube Channel..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={inputStyle}
          />

          <button
            onClick={searchChannel}
            style={searchButton}
          >
            Search
          </button>

        </div>

        {/* ===================================== */}
        {/* FILTERS */}
        {/* ===================================== */}

        <div
          style={{
            display: "flex",
            gap: "15px",
            flexWrap: "wrap",
            marginBottom: "40px",
            background: "#1e293b",
            padding: "20px",
            borderRadius: "16px"
          }}
        >

          {/* SORT FILTER */}

          <select
            value={sortFilter}
            onChange={(e) =>
              setSortFilter(e.target.value)
            }
            style={filterStyle}
          >

            <option value="views">
              Sort By Views
            </option>

            <option value="likes">
              Sort By Likes
            </option>

            <option value="comments">
              Sort By Comments
            </option>

          </select>

          {/* TIME FILTER */}

          <select
            value={timeFilter}
            onChange={(e) =>
              setTimeFilter(e.target.value)
            }
            style={filterStyle}
          >

            <option value="all">
              All Time
            </option>

            <option value="7d">
              Last 7 Days
            </option>

            <option value="30d">
              Last 30 Days
            </option>

            <option value="90d">
              Last 90 Days
            </option>

            <option value="1y">
              Last 1 Year
            </option>

          </select>

          {/* VIDEO TYPE */}

          <select
            value={videoType}
            onChange={(e) =>
              setVideoType(e.target.value)
            }
            style={filterStyle}
          >

            <option value="all">
              All Videos
            </option>

            <option value="shorts">
              Shorts
            </option>

            <option value="long">
              Long Videos
            </option>

          </select>

        </div>

        {/* ===================================== */}
        {/* LOADING */}
        {/* ===================================== */}

        {loading && (
          <h2 style={{ textAlign: "center" }}>
            Loading...
          </h2>
        )}

        {/* ===================================== */}
        {/* SEARCH RESULTS */}
        {/* ===================================== */}

        <div
          style={{
            maxWidth: "700px",
            margin: "auto"
          }}
        >

          {results.map((item, i) => (

            <div
              key={i}

              onClick={() =>
                getAnalytics(
                  item.channelTitle,
                  item.channelId
                )
              }

              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                background: "#1e293b",
                padding: "15px",
                borderRadius: "16px",
                marginBottom: "15px",
                cursor: "pointer"
              }}
            >

              <img
                src={item.thumbnail}
                alt=""
                style={{
                  width: "65px",
                  height: "65px",
                  borderRadius: "50%"
                }}
              />

              <h3>{item.channelTitle}</h3>

            </div>
          ))}

        </div>

        {/* ===================================== */}
        {/* VIDEO ANALYTICS */}
        {/* ===================================== */}

        <div id="videos">

          <h1
            style={{
              marginTop: "70px",
              marginBottom: "30px"
            }}
          >
            🎥 Video Analytics
          </h1>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "25px"
            }}
          >

            {filteredVideos.map((video, i) => (

              <div
                key={i}
                style={{
                  background: "#1e293b",
                  borderRadius: "18px",
                  overflow: "hidden"
                }}
              >

                <img
                  src={video.thumbnail}
                  alt=""
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover"
                  }}
                />

                <div style={{ padding: "20px" }}>

                  <h3>{video.title}</h3>

                  <p>
                    👁 Views:
                    {" "}
                    {video.views.toLocaleString()}
                  </p>

                  <p>
                    👍 Likes:
                    {" "}
                    {video.likes.toLocaleString()}
                  </p>

                  <p>
                    💬 Comments:
                    {" "}
                    {video.comments.toLocaleString()}
                  </p>

                </div>

              </div>
            ))}

          </div>

        </div>

        {/* ===================================== */}
        {/* BAR CHART */}
        {/* ===================================== */}

        <div id="charts">

          <h1
            style={{
              marginTop: "70px",
              marginBottom: "30px"
            }}
          >
            📊 Top Video Performance
          </h1>

          <div
            style={{
              background: "#1e293b",
              borderRadius: "18px",
              padding: "20px",
              width: "100%",
              height: "500px",
              minHeight: "500px",
              minWidth: "0",
              overflow: "hidden"
            }}
          >

            <ResponsiveContainer
              width="100%"
              height={450}
            >

              <BarChart data={filteredVideos}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis
                  dataKey="title"
                  hide
                />

                <YAxis />

                <Tooltip />

                <Legend />

                <Bar
                  dataKey="views"
                  fill="#ef4444"
                />

                <Bar
                  dataKey="likes"
                  fill="#22c55e"
                />

                <Bar
                  dataKey="comments"
                  fill="#3b82f6"
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* ===================================== */}
        {/* ENGAGEMENT CHART */}
        {/* ===================================== */}

        <div id="engagement">

          <h1
            style={{
              marginTop: "70px",
              marginBottom: "30px"
            }}
          >
            🚀 Engagement Rate
          </h1>

          <div
            style={{
              background: "#1e293b",
              borderRadius: "18px",
              padding: "20px",
              width: "100%",
              height: "500px",
              minHeight: "500px",
              minWidth: "0",
              overflow: "hidden"
            }}
          >

            <ResponsiveContainer
              width="100%"
              height={450}
            >

              <LineChart data={engagementData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="title" />

                <YAxis />

                <Tooltip />

                <Legend />

                <Line
                  type="monotone"
                  dataKey="engagement"
                  stroke="#facc15"
                  strokeWidth={3}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

    </div>
  );
}

// =====================================
// STYLES
// =====================================

const sidebarButton = {

  textDecoration: "none",

  background: "#1e293b",

  color: "white",

  padding: "16px",

  borderRadius: "14px",

  border: "1px solid #334155",

  fontSize: "16px"
};

const inputStyle = {

  width: "350px",

  padding: "15px",

  borderRadius: "12px",

  border: "1px solid #334155",

  background: "#1e293b",

  color: "white",

  fontSize: "16px",

  outline: "none"
};

const searchButton = {

  padding: "15px 25px",

  border: "none",

  borderRadius: "12px",

  background: "#ef4444",

  color: "white",

  fontWeight: "bold",

  cursor: "pointer",

  fontSize: "16px"
};

const filterStyle = {

  padding: "12px",

  borderRadius: "10px",

  background: "#0f172a",

  color: "white",

  border: "1px solid #334155",

  fontSize: "15px"
};

export default App;