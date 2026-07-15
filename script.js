const users = [
  {
    name: "Rahul Kumar",
    age: 24,
    city: "Lucknow",
    profession: "Frontend Developer",
    pic: "https://i.pravatar.cc/300?img=1",
    bio: "Passionate about building interactive web applications."
  },
  {
    name: "Priya Sharma",
    age: 22,
    city: "Delhi",
    profession: "UI/UX Designer",
    pic: "https://i.pravatar.cc/300?img=2",
    bio: "Designing clean and user-friendly digital experiences."
  },
  {
    name: "Aman Verma",
    age: 26,
    city: "Bengaluru",
    profession: "Full Stack Developer",
    pic: "https://i.pravatar.cc/300?img=3",
    bio: "Turning ideas into scalable web applications."
  },
  {
    name: "Sneha Patel",
    age: 23,
    city: "Ahmedabad",
    profession: "Software Engineer",
    pic: "https://i.pravatar.cc/300?img=4",
    bio: "Learning new technologies every day."
  },
  {
    name: "Arjun Singh",
    age: 25,
    city: "Pune",
    profession: "JavaScript Developer",
    pic: "https://i.pravatar.cc/300?img=5",
    bio: "Creating responsive and interactive websites."
  },
  {
    name: "Neha Gupta",
    age: 24,
    city: "Kanpur",
    profession: "React Developer",
    pic: "https://i.pravatar.cc/300?img=6",
    bio: "Building modern web interfaces with React."
  },
  {
    name: "Rohit Mishra",
    age: 27,
    city: "Varanasi",
    profession: "Backend Developer",
    pic: "https://i.pravatar.cc/300?img=7",
    bio: "Passionate about APIs and server-side development."
  },
  {
    name: "Anjali Yadav",
    age: 23,
    city: "Jaipur",
    profession: "Graphic Designer",
    pic: "https://i.pravatar.cc/300?img=8",
    bio: "Turning creativity into meaningful visual designs."
  },
  {
    name: "Vikas Singh",
    age: 28,
    city: "Noida",
    profession: "Python Developer",
    pic: "https://i.pravatar.cc/300?img=9",
    bio: "Writing efficient and clean Python code."
  },
  {
    name: "Pooja Mehta",
    age: 25,
    city: "Indore",
    profession: "Web Designer",
    pic: "https://i.pravatar.cc/300?img=10",
    bio: "Focused on elegant layouts and user experience."
  },
  {
    name: "Karan Malhotra",
    age: 26,
    city: "Chandigarh",
    profession: "Mobile App Developer",
    pic: "https://i.pravatar.cc/300?img=11",
    bio: "Developing high-performance mobile applications."
  },
  {
    name: "Simran Kaur",
    age: 24,
    city: "Amritsar",
    profession: "Digital Marketer",
    pic: "https://i.pravatar.cc/300?img=12",
    bio: "Helping brands grow through digital strategies."
  },
  {
    name: "Aditya Joshi",
    age: 25,
    city: "Bhopal",
    profession: "Data Analyst",
    pic: "https://i.pravatar.cc/300?img=13",
    bio: "Turning data into meaningful business insights."
  },
  {
    name: "Riya Kapoor",
    age: 23,
    city: "Mumbai",
    profession: "Frontend Developer",
    pic: "https://i.pravatar.cc/300?img=14",
    bio: "Building fast and responsive websites with modern technologies."
  },
  {
    name: "Saurabh Tiwari",
    age: 27,
    city: "Prayagraj",
    profession: "Software Engineer",
    pic: "https://i.pravatar.cc/300?img=15",
    bio: "Passionate about solving real-world coding challenges."
  },
  {
    name: "Meera Nair",
    age: 24,
    city: "Kochi",
    profession: "UI Designer",
    pic: "https://i.pravatar.cc/300?img=16",
    bio: "Designing beautiful and intuitive user experiences."
  },
  {
    name: "Harsh Agarwal",
    age: 26,
    city: "Gurugram",
    profession: "React Developer",
    pic: "https://i.pravatar.cc/300?img=17",
    bio: "Creating scalable web applications with React."
  },
  {
    name: "Kavya Reddy",
    age: 22,
    city: "Hyderabad",
    profession: "Web Developer",
    pic: "https://i.pravatar.cc/300?img=18",
    bio: "Turning creative ideas into functional websites."
  },
  {
    name: "Nitin Sharma",
    age: 28,
    city: "Patna",
    profession: "DevOps Engineer",
    pic: "https://i.pravatar.cc/300?img=19",
    bio: "Automating deployments and improving development workflows."
  },
  {
    name: "Isha Jain",
    age: 23,
    city: "Udaipur",
    profession: "Content Writer",
    pic: "https://i.pravatar.cc/300?img=20",
    bio: "Crafting engaging content that connects with readers."
  },
  {
    name: "Deepak Choudhary",
    age: 29,
    city: "Nagpur",
    profession: "Backend Developer",
    pic: "https://i.pravatar.cc/300?img=21",
    bio: "Building secure and efficient server-side applications."
  },
  {
    name: "Tanvi Desai",
    age: 24,
    city: "Surat",
    profession: "Product Designer",
    pic: "https://i.pravatar.cc/300?img=22",
    bio: "Designing products that users love to interact with."
  },
  {
    name: "Yash Thakur",
    age: 25,
    city: "Dehradun",
    profession: "Java Developer",
    pic: "https://i.pravatar.cc/300?img=23",
    bio: "Developing reliable and scalable Java applications."
  },
  {
    name: "Aditi Saxena",
    age: 22,
    city: "Agra",
    profession: "QA Engineer",
    pic: "https://i.pravatar.cc/300?img=24",
    bio: "Ensuring software quality through testing and automation."
  },
  {
    name: "Mohit Arora",
    age: 27,
    city: "Ludhiana",
    profession: "Cloud Engineer",
    pic: "https://i.pravatar.cc/300?img=25",
    bio: "Building secure and scalable cloud infrastructure."
  }
];


function showUser(arr){
    arr.forEach(function(user){
        const card = document.createElement("div");
        card.classList.add('card');

        const img = document.createElement("img");
        img.src= user.pic;
        img.classList.add("bg-img");

        const blurredLayer = document.createElement("div");
        blurredLayer.style.backgroundImage=`url(${user.pic})`;
        blurredLayer.classList.add("blurred-layer");
        

        const content = document.createElement("div");
        content.classList.add('content');

        const heading = document.createElement("h3");
        heading.textContent=user.name;

        const age = document.createElement("p");
        age.textContent=`Age:  ${user.age}`;

        const city = document.createElement("p");
        city.textContent=`City:  ${user.city}`;

        const prof = document.createElement("p");
        prof.textContent=`Profession:  ${user.profession}`;

        const bio = document.createElement("p");
        bio.textContent=`Bio:  ${user.bio}`;


        content.appendChild(heading);
        content.appendChild(age);
        content.appendChild(city);
        content.appendChild(prof);
        content.appendChild(bio);

        card.appendChild(blurredLayer);
        card.appendChild(img);
        card.appendChild(content);

        document.querySelector('.mainContainer').appendChild(card);
    });
}
showUser(users);

const mainContainer = document.querySelector(".mainContainer");
const msg = document.getElementById("msg");
const inp= document.querySelector('input');
mainContainer.style.display='none';

inp.addEventListener('input',function(){
  if(inp.value.trim()=== ''){
    mainContainer.style.display='none';
    mainContainer.innerHTML = "";
    return;
  }

  mainContainer.style.display='flex';

  let newUser = users.filter((user)=>{
    mainContainer.style.display='flex';
    return user.name.toLowerCase().startsWith(inp.value.toLowerCase());
  });

  if(newUser.length===0){
    msg.textContent= "No user found";
    mainContainer.innerHTML="";
  }
  else{
    msg.textContent='';
  }

  mainContainer.innerHTML="";
  showUser(newUser);

});
