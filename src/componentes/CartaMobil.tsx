import '../css/framework.css'

export const CartaMobil: React.FC = () => {
    return(
        <div className="carta-carousel">
            <div id="carouselExample" className="carousel slide">
                <div className="carousel-inner">

                    <div className="carousel-item active mx-auto">
                        <img src="../src/img/menu-1.jpg" className='img-carousel' alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src="../src/img/menu-2.jpg" className='img-carousel' alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src="../src/img/menu-3.jpg" className='img-carousel' alt="..." />
                    </div>

                    <div className="carousel-item">
                        <img src="../src/img/menu-4.jpg" className='img-carousel' alt="..." />
                    </div>

                    <div className="carousel-item">
                        <img src="../src/img/menu-5.jpg" className='img-carousel' alt="..." />
                    </div>

                    <div className="carousel-item">
                        <img src="../src/img/menu-6.jpg" className='img-carousel' alt="..." />
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>

                <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div> 
        </div>

        
    )

}