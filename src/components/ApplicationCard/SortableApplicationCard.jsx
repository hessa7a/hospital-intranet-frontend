import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import ApplicationCard from './ApplicationCard';

const SortableApplicationCard = ({
  application,
  preference,
  onPreferenceChange,
  saving,
  disabled
}) => {

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({
    id: application.id,
    disabled: disabled || saving
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 10 : undefined,
    position: 'relative'
  };

  const dragHandle = !disabled && (
    <button
      type="button"
      className="btn btn-sm border-0 me-auto"
      title="Drag to rearrange"
      aria-label={`Rearrange ${application.name}`}
      style={{ cursor: 'grab', touchAction: 'none' }}
      disabled={saving}
      {...attributes}
      {...listeners}
    >
      <i className="bi bi-grip-vertical"></i>
    </button>
  );

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="col-6 col-md-4 col-lg-3"
    >
      <ApplicationCard
        application={application}
        preference={preference}
        onPreferenceChange={onPreferenceChange}
        saving={saving}
        dragHandle={dragHandle}
      />
    </div>
  );
};

export default SortableApplicationCard;