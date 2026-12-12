type TitleProps = {
  name: string;
  title: string;
};

export default function Title({ name, title }: TitleProps) {
  return (
    <div className="p-4">
      <p className="text-xs text-white-500">{name}</p>
      <h2 className="text-base font-semibold text-green-900">{title}</h2>
    </div>
  );
}
