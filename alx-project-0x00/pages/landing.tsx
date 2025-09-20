import Card from "@/components/Card";
import Button from "@/components/Button";
const Landing: React.FC = () => {
  return (
    <div>
      <h1 className="text-xl font-extralight">Landing Page</h1>
      <Card />
      <Card />
      <Card />
      <Card />
      <Button title="big button" style="text-l" />
      <Button title="medium button" style="text-md" />
      <Button title="small button" style="text-sm" />
    </div>
  );
};

export default Landing;
