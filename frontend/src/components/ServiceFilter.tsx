interface ServiceFilterProps {
  availableServices: string[];
  selectedService: string;
  onChange: (service: string) => void;
}

export default function ServiceFilter({
  availableServices,
  selectedService,
  onChange,
}: ServiceFilterProps) {
  return (
    <div className="mt-6 max-w-sm">
      <label htmlFor="service-filter" className="mb-2 block text-sm font-medium text-slate-700">
        Service
      </label>
      <select
        id="service-filter"
        value={selectedService}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
      >
        <option value="">All services</option>
        {availableServices.map((service) => (
          <option key={service} value={service}>
            {service}
          </option>
        ))}
      </select>
    </div>
  );
}
