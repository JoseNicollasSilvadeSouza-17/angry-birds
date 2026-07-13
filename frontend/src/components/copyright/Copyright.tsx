import { Time } from "../time/Time";

export function Copyright() {
	return (
		<small className="footer__copyright">
			Copyright &copy; <Time className="footer__ayer" /> José Nícollas Silva de
			Souza - Todos os direitos reservados.
		</small>
	);
}
