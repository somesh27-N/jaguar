var teams = [
  {
    teamName: 'CSK',
    fullName: 'Chennai Super Kings',
    primary: 'yellow',
    secondary: 'blue',
    trophies: 5
  },
  {
    teamName: 'RCB',
    fullName: 'Royal Challengers Bengaluru',
    primary: 'red',
    secondary: 'gold',
    trophies: 1
  },
  {
    teamName: 'MI',
    fullName: 'Mumbai Indians',
    primary: 'blue',
    secondary: 'gold',
    trophies: 5
  },
  {
    teamName: 'LSG',
    fullName: 'lucknow super giants',
    primary: 'navyblue',
    secondary: 'gold',
    trophies: 5
  },
  {
    teamName: 'DC',
    fullName: 'Delhi Capitals',
    primary: 'darkblue',
    secondary: 'white',
    trophies: 5
  },
  {
    teamName: 'SRH',
    fullName: 'Sunrisers Hyderabad',
    primary: 'orange',
    secondary: 'red',
    trophies: 5
  },
  {
    teamName: 'KKR',
    fullName: 'Kolkata knight riders',
    primary: 'purple',
    secondary: 'gold',
    trophies: 5
  },
  {
    teamName: 'GT',
    fullName: 'Gujrat Titans',
    primary: 'royalblue',
    secondary: 'white',
    trophies: 5
  },
  {
    teamName: 'PBKS',
    fullName: 'Punjab Kings',
    primary: 'red',
    secondary: 'white',
    trophies: 5
  },
  {
    teamName: 'RR',
    fullName: 'Rajasthan Royals',
    primary: 'pink',
    secondary: 'blue',
    trophies: 5
  },
];

var h1 = document.querySelector("h1");
var h2 = document.querySelector("h2");
var btn = document.querySelector("button");

btn.addEventListener("click", function() {
  var team = teams[Math.floor(Math.random() * teams.length)];

  h1.innerHTML = team.teamName;
  h1.style.backgroundColor = team.primary;
  h1.style.color = team.secondary;
  h2.innerHTML = team.fullName;
});