# =========================================
# FILE: main.py
# FULL REPLACEABLE BACKEND
# =========================================

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import requests

from dotenv import load_dotenv
import os

# =========================================
# LOAD ENV VARIABLES
# =========================================

load_dotenv()

# =========================================
# FASTAPI APP
# =========================================

app = FastAPI()

# =========================================
# ENABLE CORS
# =========================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================================
# YOUTUBE API KEY
# =========================================

API_KEY = os.getenv("YOUTUBE_API_KEY")

if not API_KEY:
    raise Exception(
        "YOUTUBE_API_KEY not found in .env file"
    )

# =========================================
# HOME ROUTE
# =========================================

@app.get("/")
def home():

    return {
        "message": "YouTube Analytics Backend Running 🚀"
    }

# =========================================
# SEARCH CHANNELS
# =========================================

@app.get("/search")
def search_channel(query: str):

    try:

        # ---------------------------------
        # YOUTUBE SEARCH API
        # ---------------------------------

        url = (
            "https://www.googleapis.com/youtube/v3/search"
            f"?part=snippet"
            f"&type=channel"
            f"&maxResults=10"
            f"&q={query}"
            f"&key={API_KEY}"
        )

        # ---------------------------------
        # API REQUEST
        # ---------------------------------

        response = requests.get(
            url,
            timeout=20
        )

        data = response.json()

        # ---------------------------------
        # DEBUG PRINT
        # ---------------------------------

        print("\nSEARCH RESPONSE:")
        print(data)

        # ---------------------------------
        # HANDLE API ERROR
        # ---------------------------------

        if "error" in data:

            return {
                "error": data["error"]["message"]
            }

        # ---------------------------------
        # RESULT ARRAY
        # ---------------------------------

        results = []

        # ---------------------------------
        # NO ITEMS
        # ---------------------------------

        if "items" not in data:

            return []

        # ---------------------------------
        # LOOP CHANNELS
        # ---------------------------------

        for item in data["items"]:

            results.append({

                "channelTitle":
                    item["snippet"]["channelTitle"],

                "channelId":
                    item["snippet"]["channelId"],

                "thumbnail":
                    item["snippet"]["thumbnails"]["default"]["url"]
            })

        return results

    except Exception as e:

        print("SEARCH ERROR:", e)

        return {
            "error": str(e)
        }

# =========================================
# CHANNEL ANALYTICS
# =========================================

@app.get("/matrix")
def get_matrix(names: str):

    try:

        # ---------------------------------
        # SPLIT CHANNEL NAMES
        # ---------------------------------

        name_list = names.split(",")

        results = []

        # ---------------------------------
        # LOOP CHANNELS
        # ---------------------------------

        for name in name_list:

            # ---------------------------------
            # SEARCH CHANNEL
            # ---------------------------------

            search_url = (
                "https://www.googleapis.com/youtube/v3/search"
                f"?part=snippet"
                f"&type=channel"
                f"&maxResults=1"
                f"&q={name}"
                f"&key={API_KEY}"
            )

            search_response = requests.get(
                search_url,
                timeout=20
            )

            search_data = search_response.json()

            # ---------------------------------
            # HANDLE ERRORS
            # ---------------------------------

            if "items" not in search_data:
                continue

            if len(search_data["items"]) == 0:
                continue

            # ---------------------------------
            # GET CHANNEL ID
            # ---------------------------------

            channel_id = (
                search_data["items"][0]
                ["snippet"]["channelId"]
            )

            # ---------------------------------
            # CHANNEL DETAILS API
            # ---------------------------------

            channel_url = (
                "https://www.googleapis.com/youtube/v3/channels"
                f"?part=snippet,statistics"
                f"&id={channel_id}"
                f"&key={API_KEY}"
            )

            channel_response = requests.get(
                channel_url,
                timeout=20
            )

            channel_data = channel_response.json()

            # ---------------------------------
            # CHECK EMPTY DATA
            # ---------------------------------

            if "items" not in channel_data:
                continue

            if len(channel_data["items"]) == 0:
                continue

            # ---------------------------------
            # CHANNEL INFO
            # ---------------------------------

            item = channel_data["items"][0]

            stats = item.get("statistics", {})

            subscribers = int(
                stats.get("subscriberCount", 0)
            )

            views = int(
                stats.get("viewCount", 0)
            )

            videos = int(
                stats.get("videoCount", 0)
            )

            # ---------------------------------
            # PERFORMANCE SCORE
            # ---------------------------------

            score = (
                (subscribers / 1000000)
                + (views / 1000000000)
                + (videos / 100)
            )

            # ---------------------------------
            # SAVE RESULT
            # ---------------------------------

            results.append({

                "channel":
                    item["snippet"]["title"],

                "subscribers":
                    subscribers,

                "views":
                    views,

                "videos":
                    videos,

                "score":
                    round(score, 2),

                "channelId":
                    channel_id
            })

        return results

    except Exception as e:

        print("MATRIX ERROR:", e)

        return {
            "error": str(e)
        }

# =========================================
# VIDEO ANALYTICS
# =========================================

@app.get("/videos")
def get_videos(channel_id: str):

    try:

        # ---------------------------------
        # GET CHANNEL CONTENT DETAILS
        # ---------------------------------

        channel_url = (
            "https://www.googleapis.com/youtube/v3/channels"
            f"?part=contentDetails"
            f"&id={channel_id}"
            f"&key={API_KEY}"
        )

        channel_response = requests.get(
            channel_url,
            timeout=20
        )

        channel_data = channel_response.json()

        # ---------------------------------
        # CHECK DATA
        # ---------------------------------

        if "items" not in channel_data:
            return []

        if len(channel_data["items"]) == 0:
            return []

        # ---------------------------------
        # GET UPLOAD PLAYLIST
        # ---------------------------------

        uploads_playlist = (
            channel_data["items"][0]
            ["contentDetails"]
            ["relatedPlaylists"]
            ["uploads"]
        )

        # ---------------------------------
        # PLAYLIST API
        # ---------------------------------

        playlist_url = (
            "https://www.googleapis.com/youtube/v3/playlistItems"
            f"?part=snippet"
            f"&playlistId={uploads_playlist}"
            f"&maxResults=10"
            f"&key={API_KEY}"
        )

        playlist_response = requests.get(
            playlist_url,
            timeout=20
        )

        playlist_data = playlist_response.json()

        # ---------------------------------
        # VIDEO ARRAY
        # ---------------------------------

        videos = []

        if "items" not in playlist_data:
            return []

        # ---------------------------------
        # LOOP VIDEOS
        # ---------------------------------

        for item in playlist_data["items"]:

            try:

                # ---------------------------------
                # VIDEO ID
                # ---------------------------------

                video_id = (
                    item["snippet"]
                    ["resourceId"]
                    ["videoId"]
                )

                # ---------------------------------
                # VIDEO STATS API
                # ---------------------------------

                video_url = (
                    "https://www.googleapis.com/youtube/v3/videos"
                    f"?part=statistics"
                    f"&id={video_id}"
                    f"&key={API_KEY}"
                )

                video_response = requests.get(
                    video_url,
                    timeout=20
                )

                video_data = video_response.json()

                # ---------------------------------
                # CHECK EMPTY
                # ---------------------------------

                if "items" not in video_data:
                    continue

                if len(video_data["items"]) == 0:
                    continue

                # ---------------------------------
                # VIDEO STATS
                # ---------------------------------

                stats = (
                    video_data["items"][0]
                    .get("statistics", {})
                )

                # ---------------------------------
                # SAVE VIDEO
                # ---------------------------------

                videos.append({

                    "title":
                        item["snippet"]["title"],

                    "thumbnail":
                        item["snippet"]["thumbnails"]
                        ["medium"]["url"],

                    "publishedAt":
                        item["snippet"]["publishedAt"],

                    "views":
                        int(stats.get("viewCount", 0)),

                    "likes":
                        int(stats.get("likeCount", 0)),

                    "comments":
                        int(stats.get("commentCount", 0))
                })

            except Exception as inner_error:

                print(
                    "VIDEO ITEM ERROR:",
                    inner_error
                )

                continue

        return videos

    except Exception as e:

        print("VIDEOS ERROR:", e)

        return {
            "error": str(e)
        }