// import Demo from "./Demo";
// import PortfolioPreview from "./Portfolio";
// import Works from './Works';
// function App(){
//     return(
//     <>
//         <PortfolioPreview/>

//         {/* <Demo/> */}
        
//     </>
//     );
// }
// export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import PortfolioPreview from "./Portfolio";
import Works from "./Works";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioPreview />} />
        <Route path="/works" element={<Works />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;