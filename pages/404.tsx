import { ErrorPage } from "../components";

export default function NotFoundPage() {
  return (
    <ErrorPage
      title="Page not found"
      text="There is no page at this address. It may have moved, or the link may contain a mistake."
    />
  );
}
