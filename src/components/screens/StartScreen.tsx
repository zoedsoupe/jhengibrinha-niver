import { Button } from "../ui/Button";
import { BackgroundSparkles } from "../effects/BackgroundSparkles";
import "./StartScreen.css";

interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="start-screen">
      <BackgroundSparkles />
      <div className="start-screen__content">
        <h1 className="start-screen__title">Capture as Fofuras!!!</h1>
        <p className="start-screen__subtitle">Jhengibrinha 🎀</p>
        <p className="start-screen__message">
          Pegue os itens fofos que caem
          <br />e descubra mensagens especiais
          <br />
          de aniversário adiantado! 💕
        </p>
        <Button onClick={onStart} size="large" className="start-screen__button">
          Começar! ✨
        </Button>
      </div>
    </div>
  );
}
