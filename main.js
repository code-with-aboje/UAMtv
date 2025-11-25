
// #thumbsCount
// #commentsCount
// #whatsApp
// #shareCount
// commentContent

// initialize page div 
const body = document.querySelector('.chat-messages');
const thumbBtn = document.getElementById("thumbsCountBtn");
const whatsappBtn = document.getElementById("whatsAppBtn");
const shareBtn = document.getElementById("shareBtn");
const likesDiv = document.getElementById("likesDiv");

//initializing Ids for page content 
const commentBtn = document.getElementById("commentBtn");
const commentPage = document.querySelector(".MaincommentSection");
const submitComment = document.getElementById("submitComment");
const nav = document.getElementById("nav");
const menu = document.getElementById("menu");

//initializing Ids for span elements in reaction buttons
const thumbsContent = document.getElementById("thumbsContent");
const commentsContet = document.getElementById("commentsContent");
const whatsApp = document.getElementById("whatsApp");
const shareCount = document.getElementById("shareCount");
const reaction = document.getElementById("reaction");

//assigning counting variables 
let thumbCount = 0;
let commentCount = 0;
let commentpagecount = 0;

//initialize clicks
likesDiv.addEventListener('click', ()=>{
     thumbCount+=1;
     thumbsContent.innerHTML = thumbCount;
     reaction.innerHTML = thumbCount;
})

commentBtn.addEventListener('click', ()=>{
    if(commentPage.style.display === 'none'){
        commentPage.style.display = 'block'; // show comment page
    }else{
        commentPage.style.display = 'none';
    }
})

menu.addEventListener('click', ()=>{
    if(nav.style.display === 'none'){
        nav.style.display = 'block';
    }else{
        nav.style.display = 'none';
    }
})
// post1 styles 
/*
.post1{
  background:white;
  border: 1px,solid,#ccc;
  height:auto;
  width:100%;
  display: block;
  margin: 0 auto;
  margin-top: 3%;
  padding:0px;
  padding-bottom: 20px;
}

.admin{
  height: 50px;
  padding:4px ;

}

.imageDiv{
  height: 50px;
  width: 50px;
  border-radius: 100%;
  display: flex;
  align-items: center;
}
  .name{
  margin-left: 10px;
}
*/
// firebase configurations

  const firebaseConfig = {
  apiKey: "AIzaSyC9PHl-5YToWNrKXcSADd9rFXEmTlQHIXw",
  authDomain: "uamtv-29059.firebaseapp.com",
  databaseURL: "https://uamtv-29059-default-rtdb.firebaseio.com",
  projectId: "uamtv-29059",
  storageBucket: "uamtv-29059.firebasestorage.app",
  messagingSenderId: "135907744448",
  appId: "1:135907744448:web:9845d40b6dc3e52ddfeb25",
  measurementId: "G-7R8VZV0F0J"
};

// Initialize Firebase
  firebase.initializeApp(firebaseConfig);
  const database = firebase.database();
  const ref = database.ref("Posts");

let storedPost = '';
ref.once('value', (snapshot)=>{
      const data = snapshot.val();
      console.log('all posts',data);
      let storedPost = []; // decleared outside the loop
      if(data){
        Object.keys(data).forEach(key =>{
          let post = (`ID: ${key}`, data[key].post_text);
          storedPost.push(storedPost)
          console.log(post)
        })
      }
    })

// recreating html elements with javascript 
function createPostDiv(){
    //body id = body
  
    const postDiv = document.createElement('div');
    const admin =  document.createElement('div');
    const imageDiv = document.createElement('div');
    const img = document.createElement('img');
    const name = document.createElement('div');
    const adminName = document.createElement('p');
    const text = document.createElement('div');
    const paragragh = document.createElement('p');
    const breackage = document.createElement('br');
    const content = document.createElement('div');
    const postContent = document.createElement('img');
    const commentStats = document.createElement('div');
    const firstSegment = document.createElement('div');
    const reaction = document.createElement('span');
    const reaction2 = document.createElement('span');
    const commentReaction = document.createElement('span');
    const likeReaction = document.createElement('span');
    const secondSegment = document.createElement('div');
    const commentSection = document.createElement('div');
    const commentBtn = document.createElement('div');
    const shareDiv = document.createElement('div');
    const whatsApp = document.createElement('div');
    const MaincommentSection = document.createElement('div');
    const header = document.createElement('header');
    const comments = document.createElement('div');
    // comment1 was here
    const commentFooter = document.createElement('footer');
    const inputDiv = document.createElement('div');
    const input = document.createElement('input');
    const buttonDiv = document.createElement('div');
    const button =  document.createElement('button');

    const likesDiv = document.createElement('div');
    postDiv.style.background = 'white';
    postDiv.style.border = '1px, solid, #ccc';
    postDiv.style.height = '200';
    postDiv.style.width = '100%';
    postDiv.style.display = 'block';
    postDiv.style.margin = '0 auto';
    postDiv.style.marginTop = '3%';
    postDiv.style.padding = '0px';
    postDiv.style.paddingBottom = '20px';
    body.appendChild(postDiv);

    // styles for admin div
    postDiv.appendChild(admin);
    admin.style.height = '50px';
    admin.style.padding = '4px';

    //styles for adminProfileDiv
    admin.appendChild(imageDiv);
    imageDiv.style.height = '50px';
    imageDiv.style.width = '50px';
    imageDiv.style.borderRadius = '100%';
    imageDiv.style.display = 'flex';
    imageDiv.style.alignItems = 'center';

    // styles for imagge 
    img.src = 'admin.png';
    imageDiv.appendChild(img);
    img.style.width = 'inherit';
    img.style.height = 'inherit';
    img.style.borderRadius = 'inherit';

    // styles for name
    imageDiv.appendChild(name);
    name.style.marginLeft = '10px';

    //styles for paragragh 
   name.appendChild(adminName);
   adminName.innerText = 'Admin';
   adminName.style.fontSize = '0.9rem';
   adminName.style.fontWeight = 'bold';
   adminName.style.fontFamily = "Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif";
  
   // styles for second paragraph 
   
  postDiv.appendChild(text);
  text.style.display = 'block';
  text.style.margin = '0 auto';
  text.style.height = 'auto';
  text.style.width = '95%';
  text.style.padding = '0px';
  text.fontFamily = "Cambria, Cochin, Georgia, Times, 'Times New Roman', serif";


  //styles for paragraph
  text.appendChild(breackage)
  text.appendChild(breackage);
  text.appendChild(paragragh);
  text.style.paddingTop = '10px';
  paragragh.innerText = 'up chelsea'; 
  paragragh.style.fontFamily = "times new roman";
  paragragh.style.fontSize = '1.2rem';


postDiv.appendChild(content);
content.style.height = 'auto';
content.style.width = '100%';
content.style.display = 'block';
content.style.margin = '0 auto';
content.style.borderRadius = '5px';
content.style.marginTop = 'inherit';
content.style.display = 'flex';
content.style.alignItems = 'center';
content.style.justifyContent = 'center';
content.style.padding = '0px';

//styles for post image 
content.appendChild(postContent);
postContent.src = 'post.jpg';
postContent.style.height = 'auto';
postContent.style.width = '100%';
postContent.style.border = '1px solid #ccc';

//styles for commentStats
postDiv.appendChild(commentStats);
commentStats.style.fontFamily = "Cambria, Cochin, Georgia, Times, 'Times New Roman', serif";
commentStats.style.height = 'auto';
commentStats.style.padding = '3px';
commentStats.style.display = 'flex';
commentStats.style.justifyContent = 'space-between';
//styles for firstSegment

commentStats.appendChild(firstSegment);

//styles for reaction
firstSegment.appendChild(reaction);
firstSegment.appendChild(likeReaction);
reaction.innerText = 0;
likeReaction.innerText = 'likes';
likeReaction.style.marginLeft = '10%';

// styles for secondSegment
commentStats.appendChild(secondSegment);
secondSegment.appendChild(reaction2);
secondSegment.appendChild(commentReaction);
reaction2.innerText = 0;  
commentReaction.innerText = 'comments';
commentReaction.style.marginLeft = '5px';
secondSegment.appendChild(breackage);
//styles for commentSection
/*
.commentSection{
  background:white;
  width:95%;
  height:40px;
  display: block;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  font-family: 'Times New Roman', Times, serif;


*/
postDiv.appendChild(commentSection);
commentSection.style.background = 'white';
commentSection.style.width = '95%';
commentSection.style.height = '40px';
commentSection.style.display = 'flex';
commentSection.style.margin = '0 auto';
commentSection.style.justifyContent = 'space-between';
commentSection.style.fontFamily = "Times New Roman', Times, serif";

//styles for likesDiv
/* 
.react{
  background:#f0eded;
  height: inherit;
  width:auto;
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius:9px;
  
}
*/
commentSection.appendChild(likesDiv);
likesDiv.style.background = '#f0eded';
likesDiv.style.height = 'inherit';
likesDiv.style.width = '70px';
likesDiv.style.display = 'flex';
likesDiv.alignItems = 'center';
likesDiv.style.border = 'none';
likesDiv.borderRadius = '9px';
likesDiv.style.borderRadius = '12px';
likesDiv.style.paddingLeft = '19px';
likesDiv.style.paddingTop = '3px';
likesDiv.innerHTML =`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path fill="currentColor" d="M26 12h-6V6a3.003 3.003 0 0 0-3-3h-2.133a2.01 2.01 0 0 0-1.98 1.717l-.845 5.917L8.465 16H2v14h21a7.008 7.008 0 0 0 7-7v-7a4.005 4.005 0 0 0-4-4M8 28H4V18h4Zm20-5a5.006 5.006 0 0 1-5 5H10V17.303l3.958-5.937l.91-6.366H17a1 1 0 0 1 1 1v8h8a2.003 2.003 0 0 1 2 2Z" id="thumbsCountBtn"/></svg>`;

// styles for commentBtn
commentSection.appendChild(commentBtn);
commentBtn.style.background = '#f0eded';
commentBtn.style.height = 'inherit';
commentBtn.style.width = '70px';
commentBtn.style.display = 'flex';
commentBtn.alignItems = 'center';
commentBtn.style.border = 'none';
commentBtn.borderRadius = '9px';
commentBtn.style.borderRadius = '12px';
commentBtn.style.paddingLeft = '19px';
commentBtn.style.paddingTop = '3px';
commentBtn.addEventListener('click',()=>{
  if(MaincommentSection.style.display === 'none'){
    MaincommentSection.style.display = 'block';
  }else{
    MaincommentSection.style.display = 'none';
  }
})

commentBtn.innerHTML = `
<svg xmlns="http://www.w3.org/2000/svg" width="33" height="33" viewBox="0 0 1024 1024"><path fill="currentColor" d="M573 421c-23.1 0-41 17.9-41 40s17.9 40 41 40c21.1 0 39-17.9 39-40s-17.9-40-39-40m-280 0c-23.1 0-41 17.9-41 40s17.9 40 41 40c21.1 0 39-17.9 39-40s-17.9-40-39-40"/><path fill="currentColor" d="M894 345c-48.1-66-115.3-110.1-189-130v.1c-17.1-19-36.4-36.5-58-52.1c-163.7-119-393.5-82.7-513 81c-96.3 133-92.2 311.9 6 439l.8 132.6c0 3.2.5 6.4 1.5 9.4c5.3 16.9 23.3 26.2 40.1 20.9L309 806c33.5 11.9 68.1 18.7 102.5 20.6l-.5.4c89.1 64.9 205.9 84.4 313 49l127.1 41.4c3.2 1 6.5 1.6 9.9 1.6c17.7 0 32-14.3 32-32V753c88.1-119.6 90.4-284.9 1-408M323 735l-12-5l-99 31l-1-104l-8-9c-84.6-103.2-90.2-251.9-11-361c96.4-132.2 281.2-161.4 413-66c132.2 96.1 161.5 280.6 66 412c-80.1 109.9-223.5 150.5-348 102m505-17l-8 10l1 104l-98-33l-12 5c-56 20.8-115.7 22.5-171 7l-.2-.1C613.7 788.2 680.7 742.2 729 676c76.4-105.3 88.8-237.6 44.4-350.4l.6.4c23 16.5 44.1 37.1 62 62c72.6 99.6 68.5 235.2-8 330" id="commentsCountBtn"/><path fill="currentColor" d="M433 421c-23.1 0-41 17.9-41 40s17.9 40 41 40c21.1 0 39-17.9 39-40s-17.9-40-39-40"/></svg>
`;

// styles for share button
commentSection.appendChild(shareDiv);
shareDiv.style.background = '#f0eded';
shareDiv.style.height = 'inherit';
shareDiv.style.width = '70px';
shareDiv.style.display = 'flex';
shareDiv.alignItems = 'center';
shareDiv.style.border = 'none';
shareDiv.borderRadius = '9px';
shareDiv.style.borderRadius = '12px';
shareDiv.style.paddingLeft = '10px';
shareDiv.style.paddingTop = '8px';
shareDiv.innerHTML = `
<svg xmlns="http://www.w3.org/2000/svg" id="svg"  width="50" height="24" viewBox="0 0 24 24"><g fill="none"><g clip-path="url(#akarIconsWhatsappFill0)"><path fill="currentColor" fill-rule="evenodd" d="M17.415 14.382c-.298-.149-1.759-.867-2.031-.967c-.272-.099-.47-.148-.669.15c-.198.297-.767.966-.94 1.164c-.174.199-.347.223-.644.075c-.297-.15-1.255-.463-2.39-1.475c-.883-.788-1.48-1.761-1.653-2.059c-.173-.297-.019-.458.13-.606c.134-.133.297-.347.446-.52c.149-.174.198-.298.297-.497c.1-.198.05-.371-.025-.52c-.074-.149-.668-1.612-.916-2.207c-.241-.579-.486-.5-.668-.51c-.174-.008-.372-.01-.57-.01c-.198 0-.52.074-.792.372c-.273.297-1.04 1.016-1.04 2.479c0 1.462 1.064 2.875 1.213 3.074c.149.198 2.095 3.2 5.076 4.487c.71.306 1.263.489 1.694.625c.712.227 1.36.195 1.872.118c.57-.085 1.758-.719 2.006-1.413c.247-.694.247-1.289.173-1.413c-.074-.124-.272-.198-.57-.347m-5.422 7.403h-.004a9.87 9.87 0 0 1-5.032-1.378l-.36-.214l-3.742.982l.999-3.648l-.235-.374a9.861 9.861 0 0 1-1.511-5.26c.002-5.45 4.436-9.884 9.889-9.884a9.81 9.81 0 0 1 6.988 2.899a9.825 9.825 0 0 1 2.892 6.992c-.002 5.45-4.436 9.885-9.884 9.885m8.412-18.297A11.815 11.815 0 0 0 11.992 0C5.438 0 .102 5.335.1 11.892a11.864 11.864 0 0 0 1.587 5.945L0 24l6.304-1.654a11.881 11.881 0 0 0 5.684 1.448h.005c6.554 0 11.89-5.335 11.892-11.893a11.821 11.821 0 0 0-3.48-8.413" clip-rule="evenodd" id="whatsAppBtn"/></g><defs><clipPath id="akarIconsWhatsappFill0"><path fill="#ffff" d="M0 0h24v24H0z" class="myImage" id="whatsApp"/></clipPath></defs></g></svg>
`;
// styles for whatsApp share button
commentSection.appendChild(whatsApp);
whatsApp.style.background = '#f0eded';
whatsApp.style.height = 'inherit';
whatsApp.style.width = '70px';
whatsApp.style.display = 'flex';
whatsApp.alignItems = 'center';
whatsApp.style.border = 'none';
whatsApp.borderRadius = '9px';
whatsApp.style.borderRadius = '12px';
whatsApp.style.paddingLeft = '21px';
whatsApp.style.paddingTop = '7px';
whatsApp.innerHTML = `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none"><path d="M22 10.981L15.027 2v4.99C3.075 6.99 1.711 16.678 2.043 22l.007-.041c.502-2.685.712-6.986 12.977-6.986v4.99L22 10.98z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" id="share"/></g></svg>
`;
//styles for MaincommentSection
postDiv.appendChild(MaincommentSection);
MaincommentSection.style.display = 'none';
MaincommentSection.style.background = 'white';
MaincommentSection.style.borderTop = '1px solid #ccc';
MaincommentSection.style.padding = '0px';
MaincommentSection.style.transition = 'all ease 1s';
MaincommentSection.style.marginTop = '3%';

//styles for header
/*
header{
  background:white;
  border-bottom:2px solid #ccc ;
  text-align:center;
  font-family: 'Times New Roman', Times, serif;
  padding: 5px;
  font-size:1.1rem;
}
*/
MaincommentSection.appendChild(header);
header.style.background = 'white';
header.style.borderBottom = '2px solid #ccc';
header.style.textAlign = 'center';
header.style.fontFamily = "Times New Roman', Times, serif";
header.style.padding = '5px';
header.style.fontSize = '1.1rem';
header.innerText = 'comments';

//styles for comment


/*
.comments{
  overflow-y: auto;
  background:white;
  background:white;
  height: 200px;
  padding: 10px;
}
*/
MaincommentSection.appendChild(comments);
comments.style.overflowY = 'auto';
comments.style.background = 'white';
comments.style.height = '200px';
comments.style.padding = '10px';
comments.appendChild(breackage);




//styles for footer
/*
.commentFooter{
  background:white;
  border-top: 2px solid #ccc;
  height:auto;
  padding: 5px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #ccc;
 

*/
MaincommentSection.appendChild(commentFooter);
commentFooter.style.background = 'white';
commentFooter.style.borderTop = '2px solid #ccc';
commentFooter.style.height = 'auto';
commentFooter.style.padding = '5px';
commentFooter.style.display = 'flex';
commentFooter.style.justifyContent = 'space-between';
commentFooter.style.alignItems = 'center';
commentFooter.style.borderBottom = '1px solid #ccc'; 

//styles for input div
commentFooter.appendChild(inputDiv);
inputDiv.style.width = '90%';
inputDiv.style.height = '34px';

//styles for input
inputDiv.appendChild(input);
input.style.width = 'inherit';
input.style.height = 'inherit';
input.style.borderRadius = '7px';
input.style.border = '1px solid #ccc';
input.style.outline = 'none';
input.style.paddingLeft = '3%';
input.type = 'text';
input.placeholder = 'make a public comment';


//styles for buttonDiv
commentFooter.appendChild(buttonDiv);
buttonDiv.style.width = '100px';
buttonDiv.style.height = '34px';

//styles for button
buttonDiv.appendChild(button);
button.style.width = 'inherit';
button.style.height = 'inherit';
button.style.border = 'none';
button.style.borderRadius = '5px';
button.style.color = 'white';
button.style.background = 'rgb(18, 81, 218)';
button.style.transition = 'all 1s ease';
button.innerText = 'post';
button.style.fontWeight = 'bold';
button.addEventListener('click',()=>{
  let savedComment = input.value;
  if(savedComment.value != ''){
    const comment1 = document.createElement('div');

comments.appendChild(comment1);
comment1.style.height = 'auto';
comment1.style.width = '90%';
comment1.style.borderRadius = '8px';
comment1.style.display = 'block';
comment1.style.margin = '0 auto';
comment1.style.textAlign = 'center';
comment1.style.display = 'flex';
comment1.style.alignItems = 'center';
comment1.style.marginTop = '5%';
comment1.style.paddingTop = '4%';
comment1.style.paddingBottom = '4%';
comment1.style.paddingLeft = '0px';
// comment1.style.background = '#e4e4e4ff';
input.value = '';

const userImageDiv = document.createElement('div');
comment1.appendChild(userImageDiv);
userImageDiv.style.height = '50px';
userImageDiv.style.width = '50px';
userImageDiv.style.borderRadius = '50%';
userImageDiv.style.background = 'white';
userImageDiv.style.border = 'none';

const userImage = document.createElement('img');
userImageDiv.appendChild(userImage);

//user image styles 
userImage.src = 'admin.png';
userImage.style.height = 'inerit';
userImage.style.width = 'inherit';
userImage.style.borderRadius = 'inherit';

const userMessage = document.createElement('div');
comment1.appendChild(userMessage)
userMessage.style.marginLeft = '5%';
userMessage.style.height = 'auto';
userMessage.style.width = 'auto';
userMessage.style.padding = '10px 10px';
userMessage.style.background = '#e4e4e4ff';
userMessage.style.borderRadius = '12px';
userMessage.style.textAlign = 'left';
userMessage.style.fontFamily = "Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif";
console.log(savedComment);

  //creates a span containing user comments
  const commentName = document.createElement('span');
  const spanComment = document.createElement('span');
  const messageDiv = document.createElement('div');
  messageDiv.appendChild(spanComment);
 
  commentName.innerText = 'Ibrahim James';
  spanComment.innerText = savedComment;
  commentName.style.fontWeight = 'bold';
  userMessage.appendChild(commentName);
  userMessage.appendChild(breackage);
  userMessage.appendChild(breackage);
  userMessage.appendChild(messageDiv);

  // creates a time stamp div
const timeStampDiv = document.createElement('div');
const time = document.createElement('span');
time.innerText = '17 hrs';
timeStampDiv.appendChild(time);
comment1.appendChild(timeStampDiv);
timeStampDiv.style.height = 'auto';
timeStampDiv.style.width = '100px';
timeStampDiv.style.padding = '10px';
timeStampDiv.style.marginLeft = '3%';
timeStampDiv.style.textAlign = 'left';
timeStampDiv.style.fontSize = '0.7rem'; 

  }else{
    alert('input fileds cannot be empty')
    console.log('input fields cannot be empty')
  }

})


}



 
createPostDiv();
createPostDiv();

