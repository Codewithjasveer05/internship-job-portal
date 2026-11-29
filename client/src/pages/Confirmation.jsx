import { useLocation, Link } from 'react-router-dom';

export default function Confirmation() {
  const { state } = useLocation();

  return (
    <div className="confirm">
      <div className="check">✅</div>
      <h1>Application Submitted!</h1>
      {state ? (
        <>
          <p>
            Thank you <strong>{state.name}</strong>, your application for{' '}
            <strong>{state.title}</strong> at <strong>{state.company}</strong> has been received.
          </p>
          <p className="muted">Application ID: {state.applicationId}</p>
        </>
      ) : (
        <p>Your application has been received.</p>
      )}
      <Link to="/" className="btn">Browse More Opportunities</Link>
    </div>
  );
}