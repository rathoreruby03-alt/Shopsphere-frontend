import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="container text-center py-5">
            <h1>404</h1>
            <p>Page Not Found</p>

            <Link to="/" className="btn btn-primary">
                Go Home
            </Link>
        </div>
    );
}

export default NotFound;