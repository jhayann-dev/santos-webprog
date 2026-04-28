import Button from '../components/Button';

function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 text-center px-6">

      <h1 className="text-5xl font-bold text-zinc-900">
        404
      </h1>

      <p className="mt-3 text-lg font-medium text-zinc-700">
        Page Not Found
      </p>

      <p className="mt-2 max-w-md text-sm text-zinc-500">
        The page you are looking for doesn’t exist or has been moved.
      </p>

      <div className="mt-6">
        <Button to="/">
          Back to Home
        </Button>
      </div>

    </div>
  );
}

export default NotFoundPage;