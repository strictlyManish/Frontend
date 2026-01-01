import Navbar from './components/Navbar';
import Home from './pages/Home';
import SoftBackdrop from './components/SoftBackdrop';
import Footer from './components/Footer';
import LenisScroll from './components/lenis';
import { Route, Routes } from 'react-router-dom';
import Login from './components/Login';

function App() {
	return (
		<>
			<SoftBackdrop />
			<LenisScroll />
			<Navbar />
			<Routes>
				
				<Route path='/' element={<Home />} />
				<Route path='/login' element={<Login />} />
			</Routes>
			<Footer />
		</>
	);
}
export default App;