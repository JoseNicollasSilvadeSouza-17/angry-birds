import { X, PartyPopper } from "lucide-react";

export function MessageToast({ isSuccess }: { isSuccess: boolean }) {
	if (!isSuccess) return <X />;

	return <PartyPopper />;
}
