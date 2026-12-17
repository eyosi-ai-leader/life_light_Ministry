import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";

export default function NotFoundView() {
  return (
    <main>
      <PageHeader title="Page not found" text="This page may have moved or the address is wrong." />
      <div className="w">
        <Button href="/">Go to the home page</Button>
      </div>
    </main>
  );
}
