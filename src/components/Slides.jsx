import React from "react";

function Slides({ slides }) {

    const[indexNum,setindexNum] = React.useState(0);

    const [displayslide, setDisplaySlide] = React.useState(slides);
  const text= displayslide[indexNum].text;
  const title= displayslide[indexNum].title;

  return (
    <div>
      <div id="navigation" className="text-center">
        <button onClick={()=>setindexNum(0)} data-testid="button-restart" className="small outlined">
          Restart
        </button>
        <button onClick={ ()=>setindexNum(Math.max(0,indexNum-1))} data-testid="button-prev" className="small">
          Prev
        </button>
        <button onClick={()=>setindexNum(Math.min(slides.length-1,indexNum + 1))} data-testid="button-next" className="small">
          Next
        </button>
      </div>
      <div id="slide" className="card text-center">
        <h1 data-testid="title">{title}</h1>
        <p data-testid="text">{text}</p>
      </div>
    </div>
  );
}

export default Slides;
