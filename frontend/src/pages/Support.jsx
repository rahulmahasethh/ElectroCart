import Container from "../components/layout/Container";
import SupportChatPanel from "../components/dashboard/SupportChatPanel";
import { useAuth } from "../hooks/useAuth";

export default function Support() {
  const { user } = useAuth();

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container className="max-w-4xl">
        <SupportChatPanel userName={user?.name} />
      </Container>
    </section>
  );
}
