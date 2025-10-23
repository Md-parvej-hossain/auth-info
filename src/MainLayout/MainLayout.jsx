import { Outlet } from 'react-router';
import Header from '../Compoants/Header';
import Footer from '../Compoants/Footer';

const MainLayout = () => {
  return (
    <div>
      <Header></Header>
      <div className='min-h-[calc(100vh-289px)]'>
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default MainLayout;
