import type { SubmitEvent } from "react";
import { fieldIdSchema } from "../../shared/schemas/components";
import { Input } from "./Input";
import { Button } from "./Button";
import { toast } from "react-toastify";
import { MessageToast } from "../ui/MessageToast";

export default function Form() {
	const componentId = (id: string) => {
		return fieldIdSchema.parse(id);
	};

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();

		toast.success(<MessageToast isSuccess />);
	};

	return (
		<form onSubmit={handleSubmit} className="app__form">
			<fieldset className="app__fieldset">
				<legend className="app__legend">Ave:</legend>

				<Input
					label="Nome"
					className="app__input"
					name="name"
					id={componentId("name")}
					required
					minLength={2}
					placeholder="Ex.: Red"
				/>

				<Input
					label="Apelido"
					className="app__input"
					name="nickname"
					id={componentId("nickname")}
					minLength={2}
					placeholder="Ex.: Sobrancelhudo"
				/>

				<Button className="app__button" type="submit">
					Salve Ave
				</Button>
			</fieldset>
		</form>
	);
}
