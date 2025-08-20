import React, {  useState } from 'react'

function Quotes_form() {
  const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "Motivation" },
  { text: "Study hard what interests you the most in the most undistracted way possible.", author: "Richard Feynman", category: "Studying" },
  { text: "Happiness depends upon ourselves.", author: "Aristotle", category: "Happiness" },
  { text: "Love all, trust a few, do wrong to none.", author: "William Shakespeare", category: "Love" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon", category: "Life" },
];
 const [quote, setquote ] =useState(0)
const next =(e) =>{
  e.preventDefault();
  if (quote <quotes.length-1)
  setquote(quote +1)
}
const back =(e) =>{
  e.preventDefault();
  if(quote > 0)
  setquote(quote -1)
}
if (quotes.length-1 === quote){
  alert("No quotes available");
}

    
  return (
    <div>
      <br/>
      <form >
        <h2 className="text-2xl font-bold mb-4">Quotes</h2>
        <p className="text-gray-700 mb-2">Quote {quote + 1} of {quotes.length}</p>
        <p>"{quotes[quote].text}"</p>
        <p>- {quotes[quote].author}</p>
        <p>Category: {quotes[quote].category}</p><br></br>

        <button onClick={next} className="bg-blue-500 text-white px-4 py-2 rounded">next</button>&nbsp;&nbsp;&nbsp;
        <button onClick={back} className="bg-red-500 text-white px-4 py-2 rounded">back</button>
      </form>
    </div>
  )
}

export default Quotes_form