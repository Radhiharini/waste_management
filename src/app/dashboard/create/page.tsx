import CreateListingForm from './create-listing-form';

export default function CreateListingPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Create a New Waste Listing</h1>
      <p className="text-muted-foreground">
        Fill out the form below to list your recyclable or organic waste. Our AI assistant can help you categorize it.
      </p>
      <div className="max-w-2xl">
        <CreateListingForm />
      </div>
    </div>
  );
}
