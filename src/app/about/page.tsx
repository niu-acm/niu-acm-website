import Header from '../../components/header';
import Footer from '../../components/footer';
import Background from '@/components/background';
import AboutBoard from '../../components/about';

export default function Home() {
    return (
        <div>
            <Background />
            <Header />

            <div 
                style={{
                    backgroundColor: "rgba(0, 0, 0, 0.1)",
                    minHeight: "60vh",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                }}
            >       
                <AboutBoard
                    members={[
                        { name: "Brett Williams", position: "Chair", imageUrl: "https://media.licdn.com/dms/image/v2/D4D03AQEt_TAytsHeng/profile-displayphoto-shrink_200_200/B4DZbrE5awIEAY-/0/1747700652676?e=1799280000&v=beta&t=yZg1iqQyWDTzoS09PQ4G3kieXzRi27VacZ34PIwLYQ8" },
                        { name: "Antonio Ibarra", position: "Vice Chair", imageUrl: "https://media.licdn.com/dms/image/v2/D5603AQEWbLRlRUNguw/profile-displayphoto-shrink_800_800/B56ZY6040XGUAc-/0/1744743667325?e=1799280000&v=beta&t=EpApvHU6dmZCkhyKALox_gurODCk71OH5iOpXxySVjA" },
                        { name: "Emmett O'Callaghan", position: "Treasurer", imageUrl:"https://media.licdn.com/dms/image/v2/D5603AQHiU-aDrm2p3Q/profile-displayphoto-scale_400_400/B56aC4GJ8NJ4Ag-/0/1789795017879?e=1799280000&v=beta&t=1k7tUVDdDZjTUAQcMN9Smh2YFVXOIEJZmyof2Bu2i24" },
                        { name: "Christos Giapitzoglou", position: "Secretary", imageUrl: "https://media.licdn.com/dms/image/v2/D5603AQHchAjWQVEmwg/profile-displayphoto-scale_400_400/B56aCPxF3.G0Ag-/0/1789118407201?e=1799280000&v=beta&t=YeWBxGQ0v59Y3LNsIiTuNyks9M6sLrtGZXf5fOvoIWU"},
                        { name: "Maoyuan Sun", position: "Faculty Advisor", imageUrl: "https://media.licdn.com/dms/image/v2/D5603AQHRN5VRjLikcg/profile-displayphoto-scale_400_400/B56ZnJl25FHcAg-/0/1760023786986?e=1799280000&v=beta&t=VxSk_97RhJQOkZoBALZeGA9z-eQ_Jc8I5PWNb6B5xLQ" },                   
                     ]}
                    />  
            </div>

               <Footer />
        </div>
    );
}