import Header from '../components/header';
import Footer from '../components/footer';
import SigCard from '../components/sig_card';
import IntroBody from '../components/introbody';
import SectionBody from '../components/sectionbody';
import Background from '@/components/background';

export default function Home() {
	return (
		<div>
		<Background />
		<Header />

		<div style={{
			backgroundColor: "rgba(0, 0, 0, 0.1)",
			minHeight: "60vh",
			display: "flex",
			flexDirection: "column",
			alignItems: "center",
			justifyContent: "center",
			textAlign: "center",
		}} >
			{/* Intro Section */}
			<IntroBody
				title="NIU's Premiere Computer Science Organization"
				content="NIU ACM is your gateway to hands-on tech experience, career growth, and a community of like-minded students. Join ACM for workshops, conferences, and professional presentations, 
				Learn new skills, and have fun through socials and events- whether you're just starting out or looking to level up, there's a place for you here."
				imageSrc="https://npr.brightspotcdn.com/e1/7b/9b044d4642d389e499176c5edd69/img-9121.jpg"
				altText="come join acm with me vro. come be deckerpilled"
				join="https://huskiehub.niu.edu/NIUACM/club_signup"
			/>

			<div style={{
				width: "100%",
				maxWidth: "1500px"
			}} >
			{/* Different Section */}
			<SectionBody
				title="Why Join ACM?"
				content="Joining ACM opens the door to a world of opportunities in computer science. As a member, you'll gain access to exclusive workshops, industry talks, and networking events that can help you build practical skills and connect with professionals in the field. ACM also provides resources for career development, including resume reviews, interview prep, and job listings. Beyond the professional benefits, ACM is a welcoming community where you can collaborate on projects, make friends, and have fun while exploring your passion for technology."
				imageSrc2="https://github.com/user-attachments/assets/8f1bdde4-ca84-4f74-a254-376c473d1029"
			></SectionBody>

			{/* Speaker Section */}
			<SectionBody
				title="ACM Speaker Series Spring 2027"
				content="ACM has Three Speaker Series events planned for Spring 2027.
				These events will feature guest speakers providing their experiences and career pathes.
				Stay tuned for more details on dates and speakers!"
				content2="Free Food and Drinks will be provided at all events"
				imageSrc2="https://github.com/user-attachments/assets/f64f5d13-134c-43d9-97ae-4daa162c6629"
				link={{ url: "/speakers", text: "Speakers List" }}

				flipped={true}
			></SectionBody>

			{/* Socials Section */}
			<SectionBody
				title="ACM Socials"
				content="ACM hosts a variety of social events throughout the semester to help members connect, relax, and have fun."
				content2="Free food, games, and activities are always included!"
				imageSrc2="https://github.com/user-attachments/assets/f4c576e9-4ce5-4aad-a4db-ccac2ac55dcd"
			></SectionBody>

			{/* SIG Section */}
			<SectionBody
				title="Special Interest Groups (SIGs)"
				content="SIGs are focused subgroups where members can dive deep 
				into specific areas of tech they're passionate about.
				They’re informal, collaborative spaces that meet regularly to learn, build, and grow together."
				content2="Check out our two SIGs below to see what they’re all about. SIG activity varies by semester, but in the past they’ve hosted workshops, built projects, and members attended events such as SHARE and TechXChange"
				imageSrc3="https://github.com/user-attachments/assets/d1e339a0-25b5-479a-8272-f45287020ab8"
			></SectionBody>

			{/* Sig Cards */}
			<SigCard
				name="SIGmainframe"
				description="SIGmainframe is our deep dive into the world of enterprise computing,
				especially focused on IBM mainframes.
				Whether you're curious about what powers the world’s banking and airline systems,
				or you want to earn IBM Z Developer Badges, this is the SIG for you!"
				image_url="https://github.com/user-attachments/assets/31ebe18c-ec4c-417e-9a58-d030e6da9edc"
				flipped={false}
				link="/workshops"
			/>
			<SigCard
				name="SIGwebdev"
				description="SIGwebdev is for anyone interested in building things on the web- from total beginners to experienced devs.
				If you're into HTML/CSS, PHP, React, Tailwind, or just want to make your portfolio shine, this is your space"
				image_url="https://github.com/user-attachments/assets/13937877-1f3a-4cb8-87c9-3c832882314b"
				flipped={true}
				link="/workshops"
			/>
			</div>
		</div>
		<Footer />
		</div>
	);
}
