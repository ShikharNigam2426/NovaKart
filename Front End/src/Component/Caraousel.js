import './style/Caraousel.css'
import './style/All.css'
import ReplayIcon from '@mui/icons-material/Replay';
import SecurityIcon from '@mui/icons-material/Security';
import AOS from 'aos';
import 'aos/dist/aos.css'; 


const Carousel = () => {
    AOS.init();

    return (
        <div class="parent">
            <div class="overImg bg-light px-4 py-4" data-aos="fade-right">
                <img class="SonyLogo" src="https://imgs.search.brave.com/z86Wzp3HxQ-vxEKIymGm30P1MsYwx7bMQEU4yWKlnJg/rs:fit:500:0:0/g:ce/aHR0cHM6Ly9jbGlw/YXJ0LWxpYnJhcnku/Y29tL25ld19nYWxs/ZXJ5LzM4MDMxX3Nv/bnktbG9nby1wbmcu/cG5n" alt="" />
                <h1 class="capital py-3">The best Home Entertainment is Here</h1>
                <p className='pb-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil, maiores.</p>
                <b><a href="/">Shop Now</a></b>
            </div>
            {/* Feature Bar Section*/}
            <div className="feature d-flex align-items-center justify-content-around overflow-hidden">
                <div className="freeShipping featureContent d-flex px-5 align-items-center">
                    <img className='featureImg' src="./images/truck.png" alt="" data-aos="fade-right"/>
                    <div className="d-flex flex-column FeatureTypeContent">
                        <p className='FeatureHeading'><b>Free Shipping</b></p>
                        <p className="secondary">On order of <b>500 or more</b></p>
                    </div>
                </div>

                <div className="available featureContent d-flex px-5 align-items-center">
                    <img className='featureImg' src="./images/refresh.png" alt="" data-aos="fade-down"/>
                    <div className="d-flex flex-column FeatureTypeContent">
                        <p className='FeatureHeading'><b>
                            Satisfied or return</b></p>
                        <p className="secondary">Easy <b>7-day</b> return policy</p>
                    </div>
                </div>
                <div className="paymentSecurity featureContent d-flex px-5 align-items-center">
                    <img className='featureImg' src="./images/security.png" alt="" data-aos="fade-left"/>
                    <div className="d-flex flex-column FeatureTypeContent">
                        <p className='FeatureHeading'><b>100% secure payments</b></p>
                        <p className="secondary"><b>Visa, Mastercard, Stripe, PayPal</b></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Carousel;
