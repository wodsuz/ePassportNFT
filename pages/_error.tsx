import { ErrorPage } from "../components";

export default function BrokenPage() {
  return (
    <ErrorPage
      title="Something went wrong"
      text="This page could not be shown. Please load it again, or try again later."
    />
  );
}
