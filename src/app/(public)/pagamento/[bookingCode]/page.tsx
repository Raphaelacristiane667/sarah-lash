import { PixPaymentPanel } from "@/components/payment/pix-payment-panel";

interface PageProps {
  params: Promise<{ bookingCode: string }>;
}

export const metadata = {
  title: "Pagamento Pix",
};

export default async function PaymentPage({ params }: PageProps) {
  const { bookingCode } = await params;

  return (
    <div className="px-4 py-12 sm:px-6">
      <PixPaymentPanel bookingCode={bookingCode} />
    </div>
  );
}
