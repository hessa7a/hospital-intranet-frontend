import { useContext, useState, useEffect } from 'react';
import { UserContext } from '../../contexts/UserContext';

import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core';

import {
  SortableContext,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
  arrayMove
} from '@dnd-kit/sortable';

import { getApplications } from '../../services/applicationService';

import {
  getPreferences,
  updatePreference,
  updateOrder,
  resetPreferences
} from '../../services/preferenceService';

import SortableApplicationCard from '../ApplicationCard/SortableApplicationCard';
import Documents from '../Documents/Documents';
import SearchBar from '../SearchBar/SearchBar';

const Dashboard = () => {
  const { user } = useContext(UserContext);

  const [applications, setApplications] = useState([]);
  const [preferences, setPreferences] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8
      }
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  );

  // Load applications and preferences
  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [applicationData, preferenceData] =
          await Promise.all([
            getApplications(),
            getPreferences()
          ]);

        setApplications(applicationData);
        setPreferences(preferenceData);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  // Retrieve an application's preference
  const getPreference = (applicationId) => {
    return preferences.find(
      (preference) => preference.application_id === applicationId
    );
  };

  // Update favourite or hidden status
  const handlePreferenceChange = async (applicationId, data) => {
    setSaving(true);
    setError('');

    try {
      const updated = await updatePreference(applicationId, data);

      setPreferences((previous) => [
        ...previous.filter(
          (preference) => preference.application_id !== applicationId
        ),
        updated
      ]);

    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Reset preferences
  const handleReset = async () => {
    if (!window.confirm('Reset your application preferences?')) {
      return;
    }

    setSaving(true);
    setError('');

    try {
      await resetPreferences();

      setPreferences([]);
      setFilter('all');
      setSearchTerm('');

    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Sort applications using saved preferences
  const orderedApplications = [...applications].sort((a, b) => {

    const orderA =
      getPreference(a.id)?.display_order ?? applications.indexOf(a);

    const orderB =
      getPreference(b.id)?.display_order ?? applications.indexOf(b);

    return orderA - orderB || a.id - b.id;
  });

  // Search and filter applications
  const filteredApplications = orderedApplications.filter(
    (application) => {

      const preference = getPreference(application.id);

      const matchesSearch = application.name
        .toLowerCase()
        .includes(searchTerm.trim().toLowerCase());

      if (!matchesSearch) {
        return false;
      }

      if (filter === 'hidden') {
        return preference?.is_hidden === true;
      }

      if (filter === 'favorites') {
        return preference?.is_favorite && !preference?.is_hidden;
      }

      return !preference?.is_hidden;
    }
  );

  // Separate applications by type
  const webApplications = filteredApplications.filter(
    (app) => app.application_type === 'web'
  );

  const desktopApplications = filteredApplications.filter(
    (app) => app.application_type === 'desktop'
  );

  // Handle drag and drop
  const handleDragEnd = async (event, items) => {
    const { active, over } = event;

    if (
      !over ||
      active.id === over.id ||
      filter !== 'all' ||
      searchTerm.trim() ||
      saving
    ) {
      return;
    }

    const oldIndex = items.findIndex(
      (app) => app.id === active.id
    );

    const newIndex = items.findIndex(
      (app) => app.id === over.id
    );

    if (oldIndex === -1 || newIndex === -1) {
      return;
    }

    const reordered = arrayMove(items, oldIndex, newIndex);

    const sectionIds = new Set(
      items.map((app) => app.id)
    );

    let sectionIndex = 0;

    const newOrder = orderedApplications.map((app) => {

      if (sectionIds.has(app.id)) {
        return reordered[sectionIndex++];
      }

      return app;
    });

    setSaving(true);
    setError('');

    try {
      await updateOrder(
        newOrder.map((app) => app.id)
      );

      setPreferences((previous) =>
        newOrder.map((app, index) => {

          const existing = previous.find(
            (pref) => pref.application_id === app.id
          );

          return {
            user_id: user.id,
            application_id: app.id,
            is_hidden: false,
            is_favorite: false,
            ...existing,
            display_order: index
          };
        })
      );

    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Render application sections
  const renderApplications = (items) => (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={(event) => handleDragEnd(event, items)}
    >

      <SortableContext
        items={items.map((app) => app.id)}
        strategy={rectSortingStrategy}
      >

        <div className="row g-3">

          {items.map((application) => (
            <SortableApplicationCard
              key={application.id}
              application={application}
              preference={getPreference(application.id)}
              onPreferenceChange={handlePreferenceChange}
              saving={saving}
              disabled={
                filter !== 'all' ||
                Boolean(searchTerm.trim())
              }
            />
          ))}

          {items.length === 0 && (
            <p className="text-secondary">
              No matching applications found.
            </p>
          )}

        </div>

      </SortableContext>

    </DndContext>
  );

  return (
    <main className="container-fluid p-4">

      {/* Employee information */}

      <h1>Welcome, {user.name}</h1>
      <p>{user.job_title}</p>
      <p>{user.department?.name}</p>

      {/* Universal search */}

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {/* Application filters */}

      <div className="d-flex flex-wrap gap-2 mb-4">

        <button
          className={`btn ${
            filter === 'all'
              ? 'btn-primary'
              : 'btn-outline-primary'
          }`}
          onClick={() => setFilter('all')}
        >
          All Applications
        </button>

        <button
          className={`btn ${
            filter === 'favorites'
              ? 'btn-primary'
              : 'btn-outline-primary'
          }`}
          onClick={() => setFilter('favorites')}
        >
          <i className="bi bi-star me-2"></i>
          Favourites
        </button>

        <button
          className={`btn ${
            filter === 'hidden'
              ? 'btn-primary'
              : 'btn-outline-primary'
          }`}
          onClick={() => setFilter('hidden')}
        >
          <i className="bi bi-eye-slash me-2"></i>
          Hidden
        </button>

        <button
          className="btn btn-outline-secondary ms-auto"
          onClick={handleReset}
          disabled={saving || loading}
        >
          <i className="bi bi-arrow-counterclockwise me-2"></i>
          Reset Preferences
        </button>

      </div>

      {/* Error message */}

      {error && (
        <p className="text-danger" role="alert">
          {error}
        </p>
      )}

      {/* Application sections */}

      {loading ? (
        <p>Loading applications...</p>
      ) : (
        <>

          <section className="mb-4">
            <h2 className="mb-3">Web Applications</h2>

            {renderApplications(webApplications)}
          </section>

          <section className="mb-4">
            <h2 className="mb-3">Desktop Applications</h2>

            {renderApplications(desktopApplications)}
          </section>

        </>
      )}

      {/* Important documents */}

      <Documents searchTerm={searchTerm} />

    </main>
  );
};

export default Dashboard;