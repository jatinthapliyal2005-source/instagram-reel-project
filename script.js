const reels=[
  {
    "username": "travelwithria",
    "likeCount": 12450,
    "isLiked": true,
    "commentCount": 342,
    "caption": "Sunset hits different in the mountains 🌄",
    "video": "./video/video1.mp4",
    "userprofile": "https://example.com/profiles/ria.jpg",
    "shareCount": 210,
    "isFollowed": true
  },
  {
    "username": "fitwitharjun",
    "likeCount": 9850,
    "isLiked": false,
    "commentCount": 120,
    "caption": "Consistency beats motivation 💪",
    "video": "./video/video2.mp4",
    "userprofile": "https://example.com/profiles/arjun.jpg",
    "shareCount": 95,
    "isFollowed": false
  },
  {
    "username": "foodie_anu",
    "likeCount": 18760,
    "isLiked": true,
    "commentCount": 560,
    "caption": "Street momos review 😍",
    "video": "./video/video3.mp4",
    "userprofile": "https://example.com/profiles/anu.jpg",
    "shareCount": 430,
    "isFollowed": true
  },
  {
    "username": "techwithdev",
    "likeCount": 7650,
    "isLiked": false,
    "commentCount": 89,
    "caption": "3 VS Code extensions you need ⚡",
    "video": "./video/video4.mp4",
    "userprofile": "https://example.com/profiles/dev.jpg",
    "shareCount": 150,
    "isFollowed": false
  },
  {
    "username": "dancewithmegha",
    "likeCount": 22340,
    "isLiked": true,
    "commentCount": 780,
    "caption": "Trying this trending step 🔥",
    "video": "./video/video5.mp4",
    "userprofile": "https://example.com/profiles/megha.jpg",
    "shareCount": 510,
    "isFollowed": true
  },
  {
    "username": "naturelens",
    "likeCount": 13420,
    "isLiked": false,
    "commentCount": 210,
    "caption": "Morning calm by the river 🌿",
    "video": "./video/video6.mp4",
    "userprofile": "https://example.com/profiles/nature.jpg",
    "shareCount": 175,
    "isFollowed": false
  },
  {
    "username": "dailyhumor",
    "likeCount": 30120,
    "isLiked": true,
    "commentCount": 1020,
    "caption": "When Monday hits you 😂",
    "video": "./video/video7.mp4",
    "userprofile": "https://example.com/profiles/humor.jpg",
    "shareCount": 890,
    "isFollowed": true
  },
  {
    "username": "makeupbytara",
    "likeCount": 15400,
    "isLiked": false,
    "commentCount": 340,
    "caption": "5-minute soft glam tutorial 💄",
    "video": "./video/video8.mp4",
    "userprofile": "https://example.com/profiles/tara.jpg",
    "shareCount": 260,
    "isFollowed": false
  },
  {
    "username": "carlover_raj",
    "likeCount": 11200,
    "isLiked": true,
    "commentCount": 150,
    "caption": "POV: Your dream car startup sound 🏎️",
    "video": "./video/video9.mp4",
    "userprofile": "https://example.com/profiles/raj.jpg",
    "shareCount": 140,
    "isFollowed": true
  },
  {
    "username": "studywithneha",
    "likeCount": 8900,
    "isLiked": false,
    "commentCount": 95,
    "caption": "Productive study routine 📚",
    "video": "./video/video10.mp4",
    "userprofile": "https://example.com/profiles/neha.jpg",
    "shareCount": 80,
    "isFollowed": false
  }
]
let sum='';
reels.forEach(function(elem){
   sum=sum+`  <div id="reel">
                    <video autoplay loop muted src="${elem.video}"></video>
                    <div id="bottom">
                        <div id="user">
                            <img src="${elem.userprofile}" alt="">
                              <h1>${elem.username}</h1>
                              <button>${elem.isFollowed?'UnFollow':'Follow'}</button>
                        </div>
                        <h3>${elem.caption}</h3>
                    </div>
                    <div id="right">
                        <div id="like">
                            <h4 id="like-icon">${elem.isLiked?'<i id="love" class="ri-heart-3-fill"></i>':'<i class="ri-heart-3-line"></i>'}</h4>
                            <h6>${elem.likeCount}</h6>
                        </div>
                            <div id="comment">
                            <h4 id="comment-icon"><i class="ri-chat-3-line"></i></h4>
                            <h6>${elem.commentCount}</h6>
                        </div>
                            <div id="share">
                            <h4 id="share-icon"><i class="ri-share-forward-line"></i></h4>
                            <h6>${elem.shareCount}</h6>
                        </div>
                         <div id="menu">
                            <h4 id="menu-icon"><i class="ri-more-2-fill"></i></h4>
                            
                        </div>

                    </div>
                   
                </div>`
});
let allreels=document.querySelector('#all-reels');
allreels.innerHTML=sum;