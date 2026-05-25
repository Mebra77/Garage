
 
import { Link } from 'react-router-dom';

export default function Home(){
	return(
		<section className="mx-auto mt-10 max-w-md rounded bg-white p-6 text-center shadow">
			<h1 className="text-3xl font-bold text-blue-600">Welcome to XYZ Garage</h1>
			<p className="mt-4 text-gray-600">
				This garage system helps users manage vehicles, services, technicians, and payments in one simple place.
			</p>
			<p className="mt-3 text-gray-600">
				Keep service records organized and follow garage activities easily.
			</p>
			<Link className="mt-6 inline-block rounded bg-blue-600 px-4 py-2 text-white" to="/dashboard">
				Go to Dashboard
			</Link>
		</section>
		)
}
