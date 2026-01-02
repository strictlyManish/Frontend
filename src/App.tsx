import Navbar from './components/Navbar';
import Home from './pages/Home';
import SoftBackdrop from './components/SoftBackdrop';
import Footer from './components/Footer';
import LenisScroll from './components/lenis';
import { Route, Routes } from 'react-router-dom';
import Login from './components/Login';
import Generate from './pages/Generate';
import MyGeneration from './pages/MyGeneration';

function App() {
	return (
		<>
			<SoftBackdrop />
			<LenisScroll />
			<Navbar />
			<Routes>
				<Route path='/' element={<Home />} />
				<Route path='/login' element={<Login />} />
				<Route path='/generate' element={<Generate />} />
				<Route path='/my-generation' element={<MyGeneration />} />
			</Routes>
			<Footer />
		</>
	);
}
export default App;