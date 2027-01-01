import RegistrationIcon from "@/components/RegistrationIcons";
import {
  registrationOptions,
  type RegistrationAudience,
} from "@/lib/conference";

type RegistrationButtonsProps = {
  classNameByAudience: Record<RegistrationAudience, string>;
  containerClassName?: string;
  ariaLabelByAudience?: Partial<Record<RegistrationAudience, string>>;
};

export default function RegistrationButtons({
  classNameByAudience,
  containerClassName,
  ariaLabelByAudience,
}: RegistrationButtonsProps) {
  return (
    <div className={containerClassName}>
      {registrationOptions.map((option) => (
        <a
          key={option.href}
          href={option.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabelByAudience?.[option.audience]}
          className={classNameByAudience[option.audience]}
        >
          <span className="inline-flex items-center gap-2">
            <RegistrationIcon audience={option.audience} />
            <span>{option.label}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
