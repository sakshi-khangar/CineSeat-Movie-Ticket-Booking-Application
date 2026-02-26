import React from "react";
import MovieCard from "../Components/MovieCard";

//hindi movies Nagpur
import chhava from "../assets/chhava.png";
import Kgf from "../assets/Kgf.png";
import pushpa from "../assets/pushpa.png";
import golmaal from "../assets/golmaal.png";
import idiots from "../assets/idoits.png";
import dhamaal from "../assets/dhammal.png";
//marathi movies Nagpur
import jhimma from "../assets/jhimma.png";
import sairat from "../assets/sairat.png";
import duniyadari from "../assets/duniyadari.png";
//English movies Nagpur
import dragon from "../assets/dragon.png";
import challenger from "../assets/challegers.png";
import dune from "../assets/dune.png";
import avatar from "../assets/avatar.png";

//hindi movies mumbai
import fighter from "../assets/Fighter.png";
import dhadak from "../assets/dhadak.png";
import sitaare from "../assets/sitare.png";
import war from "../assets/war.png"; 
import bhaghi from "../assets/bhaghi.png";
import son from "../assets/son.png";
//marathi movies mumbai
import phullwanti from "../assets/phullwanti.png";
import ved from "../assets/ved.png";
import mitwaa from "../assets/mitwaa.png";
import ganpati from "../assets/ganpati.png";
//English movies mumbai
import good from "../assets/good.png";
// import dune from "../assets/dune.png";
// import avatar from "../assets/dune.png";

//hindi movies pune
// import fighter from "../assets/fighter.png";
import Animal from "../assets/animal.png";
import saiyaara from "../assets/saiyaara.png";
// import bhaghi from "../assets/bhaghi.png";
// import dhamaal from "../assets/dhammal.png";
//marathi movies pune
// import mitwaa from "../assets/mitwa.png";
// import jhimma from "../assets/jhimma.png";
// import duniyadari from "../assets/duniyadari.png";
//..
import ghuma from "../assets/ghuma.png";
//English movies pune
import gandhi from "../assets/gandhi.png";
import life from "../assets/life.png";
// import good from "../assets/good.png";
import troy from "../assets/troy.png";
//.

function Home({ selectedCity, selectedLanguage,searchTerm, isLoggedIn }) {

  const movies = [

    //hindi movies Nagpur
    { id: 1, title: "Chhava",rating: 9.2, language: "Hindi", city: "Nagpur", poster: chhava },
    { id: 2, title: "KGF Chapter 2",rating: 6.0, language: "Hindi", city: "Nagpur", poster: Kgf },
    { id: 3, title: "Pushpa 2",rating: 8.1, language: "Hindi", city: "Nagpur", poster: pushpa },
    { id: 4, title: "Golmaal 3",rating: 7.5, language: "Hindi", city: "Nagpur", poster: golmaal },
    { id: 5, title: "3 Idiots",rating: 9.1, language: "Hindi", city: "Nagpur", poster: idiots },
    { id: 6, title: "Dhamaal",rating: 8.5, language: "Hindi", city: "Nagpur", poster: dhamaal },
    //marathi movies nagpur
    { id: 7, title: "Jhimma",rating: 7.8, language: "Marathi", city: "Nagpur", poster: jhimma },
    { id: 8, title: "Sairat",rating: 7.0, language: "Marathi", city: "Nagpur", poster: sairat },
    { id: 9, title: "Duniyadari",rating: 4.7, language: "Marathi", city: "Nagpur", poster: duniyadari },
    //english movies nagpur
    { id: 10, title: "How to Train Your Dragon",rating: 6.9, language: "English", city: "Nagpur", poster: dragon },
    { id: 11, title: "Challengers",rating: 7.3, language: "English", city: "Nagpur", poster: challenger},
    { id: 12, title: "Dune",rating: 4.7, language: "English", city: "Nagpur", poster: dune },
    { id: 13, title: "Avatar",rating: 8.0, language: "English", city: "Nagpur", poster: avatar },

    // hindi movies mumbai
    { id: 14, title: "Fighter",rating: 6.0, language: "Hindi", city: "Mumbai", poster: fighter },
    { id: 15, title: "Dhadak 2",rating: 7.9, language: "Hindi", city: "Mumbai", poster: dhadak },
    { id: 16, title: "Sitaare Zameen Par", rating: 5.5, language: "Hindi", city: "Mumbai", poster: sitaare},
    { id: 17, title: "War 2",rating: 6.9, language: "Hindi", city: "Mumbai", poster: war },
    { id: 18, title: "Bhaaghi 4",rating: 9.0, language: "Hindi", city: "Mumbai", poster: bhaghi },
    { id: 19, title: "Son of Sardaar 2",rating: 4.9, language: "Hindi", city: "Mumbai", poster: son },
    //marathi movies mumbai
    { id: 20, title: "Phullwanti",rating: 5.9, language: "Marathi", city: "Mumbai", poster: phullwanti },
    { id: 21, title: "Ved",rating: 6.9, language: "Marathi", city: "Mumbai", poster: ved },
    { id: 22, title: "Mitwaa",rating: 8.2, language: "Marathi", city: "Mumbai", poster: mitwaa },
    { id: 23, title: "Gharat Ganpati",rating: 9.4, language: "Marathi", city: "Mumbai", poster: ganpati },
    //english movies mumbai
    { id: 24, title: "Good Will Hunting",rating: 4.9, language: "English", city: "Mumbai", poster: good },
    { id: 25, title: "Dune",rating: 5.3, language: "English", city: "Mumbai", poster: dune },
    { id: 26, title: "Avatar: The Way of Water", rating: 7.6, language: "English", city: "Mumbai", poster: avatar},


    // hindi movies Pune
    { id: 27, title: "Fighter", rating: 7.0, language: "Hindi", city: "Pune", poster: fighter},
    { id: 28, title: "Animal",rating: 7.2, language: "Hindi", city: "Pune", poster: Animal },
    { id: 29, title: "Saiyaara",rating: 6.4, language: "Hindi", city: "Pune", poster: saiyaara },
    { id: 30, title: "Bhaaghi 4", rating: 9.0, language: "Hindi", city: "Pune", poster: bhaghi},
    { id: 31, title: "Dhamaal", rating: 6.7, language: "Hindi", city: "Pune", poster: dhamaal},
    //marathi movies pune
    { id: 32, title: "Mitwaa",rating: 5.7, language: "Marathi", city: "Pune", poster: mitwaa },
    { id: 33, title: "Jhimma", rating: 7.9, language: "Marathi", city: "Pune", poster: jhimma},
    { id: 34, title: "Duniyadari", rating: 8.9, language: "Marathi", city: "Pune", poster: duniyadari},
    { id: 35, title: "Phullwanti", rating: 5.5, language: "Marathi", city: "Pune", poster: phullwanti},
    { id: 36, title: "Nach Ga Ghuma",rating: 7.0, language: "Marathi", city: "Pune", poster: ghuma },
    //english movies pune
    { id: 37, title: "Gandhi",rating: 9.1, language: "English", city: "Pune", poster: gandhi },
    { id: 38, title: "Life of Pi",rating: 5.8, language: "English", city: "Pune", poster: life },
    { id: 39, title: "Good Will Hunting", rating: 7.3, language: "English", city: "Pune", poster: good},
    { id: 40, title: "Troy",rating: 4.0, language: "English", city: "Pune", poster: troy },
    { id: 41, title: "How to Train Your Dragon", rating: 6.0, language: "English", city: "Pune", poster: dragon},
  ];


const filteredMovies = movies.filter(movie => {

  const matchCity = movie.city === selectedCity;

  const matchLanguage =
    selectedLanguage === "All" ||
    movie.language === selectedLanguage;

  const matchSearch =
    movie.title.toLowerCase().includes(searchTerm.toLowerCase());

  return matchCity && matchLanguage && matchSearch;
});



return (
  <div style={{ padding: "40px" }}>
    <h2>
      🎬 Movies in {selectedCity} ({selectedLanguage})
    </h2>

    <div className="movies-container">
  {filteredMovies.length > 0 ? (
    filteredMovies.map((movie) => (<MovieCard key={movie.id} movie={movie} isLoggedIn={isLoggedIn}/>))
  ) : (
    <h3 style={{color:"black",fontSize:"40px",}}>No movies available</h3>
  )}
</div>

  </div>
)
}

export default Home
