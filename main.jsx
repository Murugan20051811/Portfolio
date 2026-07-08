
// import './index.css'
// import App from './App.jsx'
// import Professionalcard from './Professionalcard.jsx'
// import Qrcodegenerator from './qrcodegenerator.jsx'
// import Usestate from './usestate.jsx'
// import './css/qr-code.css'
import './index.css';
import './portfolio/css/footer.css'
// import './css/professionalcard.css'
// import './App.css'
// import {Saran,Event} from './demoworks/saran.jsx'
// import { Adviceapp } from './projects/Adviceapp.jsx'
// import './projects/Advice.css'
// import { Bmiapp } from './projects/Bmiapp.jsx'
// import './projects/Bmi.css'
// import { Project } from './projects/Project.jsx'
// import App from './projects/pcode.jsx'


// createRoot.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     {/* 
//     {/*  
//     <Usestate/>
//     <Saran/>
//         <App />
//        <Qrcodegenerator/>
//        <Professionalcard />
//        <Adviceapp/>
//        <Bmiapp/>
//        <Project/>
//       <App/>
//     */}
//       <BrowserRouter>
//       <Footer />
//     </BrowserRouter>
//   </React.StrictMode>
// )
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App1 from './App1.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App1 />
  </StrictMode>
);
