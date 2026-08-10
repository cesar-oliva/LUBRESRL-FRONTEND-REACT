import '@styles/header_style.css';

interface Props {
  title: string;
  actions?: React.ReactNode;
}

export default function PageHeader({ title, actions }: Props) {
  return (
    <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center mb-3 w-100 gap-2">
      <h1 className="title m-0">{title}</h1>
      {actions && <div className="d-flex flex-row flex-wrap gap-2 mt-2 mt-md-0 ms-md-auto">{actions}</div>}
    </div>
  );
}
