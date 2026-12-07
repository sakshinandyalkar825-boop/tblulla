import React, { useState, useEffect } from 'react';
import EventModal from '../components/EventModal';
import { eventService, uploadFile } from '../services/firebaseService';

const getAdminImageUrl = (url) => {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('blob:') || trimmed.startsWith('data:')) {
    return trimmed;
  }
  const cleanPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  if (cleanPath.startsWith('/admin/')) return cleanPath;
  const publicUrl = process.env.PUBLIC_URL || '/admin';
  const prefix = publicUrl.endsWith('/') ? publicUrl.slice(0, -1) : publicUrl;
  return `${prefix}${cleanPath}`;
};

const EventThumbnail = ({ event }) => {
  const [imgError, setImgError] = useState(false);
  const rawUrl = (event.images && event.images.length > 0) ? event.images[0] : event.imageUrl;
  const src = getAdminImageUrl(rawUrl);

  if (!src || imgError) {
    const initial = event.title ? event.title.trim().charAt(0).toUpperCase() : 'E';
    return (
      <div className="w-12 h-12 rounded-lg bg-blue-50 dark:bg-slate-700 border border-blue-200 dark:border-slate-600 flex items-center justify-center mr-3 flex-shrink-0 text-blue-600 dark:text-blue-400 font-bold text-base shadow-sm">
        {initial}
      </div>
    );
  }

  return (
    <div className="relative mr-3 flex-shrink-0">
      <img
        src={src}
        alt={event.title}
        onError={() => setImgError(true)}
        className="w-12 h-12 rounded-lg object-cover border border-slate-200 dark:border-slate-700 shadow-sm"
      />
      {event.images && event.images.length > 1 && (
        <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow">
          {event.images.length}
        </span>
      )}
    </div>
  );
};

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  useEffect(() => {
    loadEvents();
  }, []);

  const mapStorageUrlToLocal = (url) => {
    if (typeof url !== 'string') return '';
    const trimmed = url.trim();
    if (trimmed.includes('46bf76dd-0efd-4604-b0ba-62e936a91125')) return '/events/pashan-palavi-2013/pashan-palavi-1.jpg';
    if (trimmed.includes('5f94e437-61e3-4db7-b9a6-e920741e6faf')) return '/events/pashan-palavi-2013/pashan-palavi-2.jpg';
    if (trimmed.includes('DSC_0186')) return '/events/shiku-anande-2014/shiku-anande-1.jpg';
    if (trimmed.includes('DSC_0343')) return '/events/shiku-anande-2014/shiku-anande-2.jpg';
    if (trimmed.includes('DSC_0308')) return '/events/shiku-anande-2014/shiku-anande-3.jpg';
    if (trimmed.includes('DSC_0337')) return '/events/namo-dnyanay-2015/namo-dnyanay-1.jpg';
    if (trimmed.includes('DSC_0029')) return '/events/namo-dnyanay-2015/namo-dnyanay-2.jpg';
    if (trimmed.includes('DSC_0054')) return '/events/namo-dnyanay-2015/namo-dnyanay-3.jpg';
    if (trimmed.includes('sv064')) return '/events/shikshan-maza-vasa-2021/shikshan-maza-vasa-1.jpg';
    if (trimmed.includes('sv048')) return '/events/shikshan-maza-vasa-2021/shikshan-maza-vasa-2.jpg';
    if (trimmed.includes('DSC_0437')) return '/events/shikshan-maza-vasa-2022/shikshan-maza-vasa-1.jpg';
    if (trimmed.includes('DSC_0216')) return '/events/shikshan-maza-vasa-2022/shikshan-maza-vasa-2.jpg';
    return trimmed;
  };

  const resolveEventImages = (event) => {
    const title = event.title || '';
    const id = event.id || '';

    let images = event.images || [];
    if (!Array.isArray(images) || images.length === 0) {
      if (event.imageUrl) images = [event.imageUrl];
      else if (event.imageUrls && Array.isArray(event.imageUrls)) images = event.imageUrls;
    }

    const mapped = images
      .map(mapStorageUrlToLocal)
      .filter(
        (img) =>
          typeof img === 'string' &&
          img.trim().length > 0 &&
          !img.includes('admin-a6f7e.firebasestorage.app')
      );

    if (mapped.length > 0) return mapped;

    if (id === 'dLvXtEPiJjcjX8NzKYMj' || /shiku\s*a*nande/i.test(title)) {
      return [
        "/events/shiku-anande-2014/shiku-anande-1.jpg",
        "/events/shiku-anande-2014/shiku-anande-2.jpg",
        "/events/shiku-anande-2014/shiku-anande-3.jpg"
      ];
    }
    if (id === 'pON6xtDhVo4j8sRCaFG4' || /namo\s*dnyanay/i.test(title)) {
      return [
        "/events/namo-dnyanay-2015/namo-dnyanay-1.jpg",
        "/events/namo-dnyanay-2015/namo-dnyanay-2.jpg",
        "/events/namo-dnyanay-2015/namo-dnyanay-3.jpg"
      ];
    }
    if (id === '3p5uJ6pnnXojc1AnL1vx' || /pashan\s*palavi/i.test(title)) {
      return [
        "/events/pashan-palavi-2013/pashan-palavi-1.jpg",
        "/events/pashan-palavi-2013/pashan-palavi-2.jpg"
      ];
    }
    if (id === 'no8ArWZj2kjAHHKb0zvc' || /shikshan\s*maza\s*vasa.*2022/i.test(title)) {
      return [
        "/events/shikshan-maza-vasa-2022/shikshan-maza-vasa-1.jpg",
        "/events/shikshan-maza-vasa-2022/shikshan-maza-vasa-2.jpg"
      ];
    }
    if (id === 'pKrbNIRRy8MdKYxqcaIP' || /shikshan\s*maza\s*vasa.*2021/i.test(title)) {
      return [
        "/events/shikshan-maza-vasa-2021/shikshan-maza-vasa-1.jpg",
        "/events/shikshan-maza-vasa-2021/shikshan-maza-vasa-2.jpg"
      ];
    }

    return [];
  };

  const loadEvents = async () => {
    try {
      const eventsData = await eventService.getAll();
      const mapped = eventsData.map((ev) => {
        const resolved = resolveEventImages(ev);
        return {
          ...ev,
          images: resolved,
          imageUrl: resolved[0] || '',
        };
      });
      setEvents(mapped);
    } catch (error) {
      console.error('Error loading events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      console.log('EVENTS: Starting handleSubmit with formData:', formData);

      let uploadedImageUrls = [];
      let existingImageUrls = formData.existingImages || [];

      // Handle multiple new image uploads
      if (formData.images && formData.images.length > 0) {
        console.log('EVENTS: Uploading', formData.images.length, 'new images');

        for (let i = 0; i < formData.images.length; i++) {
          const image = formData.images[i];
          try {
            const imagePath = `events/${Date.now()}_${i}_${image.name}`;
            console.log('EVENTS: Uploading image:', imagePath);
            const imageUrl = await uploadFile(image, imagePath);
            console.log('EVENTS: Successfully uploaded:', imageUrl);
            uploadedImageUrls.push(imageUrl);
          } catch (uploadError) {
            console.error('EVENTS: Error uploading image:', uploadError);
            const errorMsg = uploadError?.code === 'storage/unauthorized'
              ? 'Permission Denied: Firebase Storage rules are blocking upload. Please set rules in Firebase Console -> Storage -> Rules.'
              : (uploadError?.message || 'Please try again.');
            alert(`Failed to upload image ${image.name}:\n${errorMsg}`);
            return;
          }
        }
      }

      // Combine existing and new images
      const allImages = [...existingImageUrls, ...uploadedImageUrls];
      console.log('EVENTS: All images combined:', allImages);

      // Set primary image for backward compatibility
      const primaryImage = allImages.length > 0 ? allImages[0] : '';

      const eventData = {
        year: formData.year,
        title: formData.title,
        description: formData.description,
        date: formData.date || new Date().toISOString().split('T')[0],
        time: formData.time || new Date().toLocaleTimeString('en-US', { hour12: false }),
        location: formData.location || 'To be announced',
        status: formData.status || 'upcoming',
        attendees: formData.attendees || 0,
        imageUrl: primaryImage, // Keep for backward compatibility
        images: allImages // New multiple images array
      };

      console.log('EVENTS: Final event data:', eventData);

      if (editingEvent) {
        console.log('EVENTS: Updating existing event:', editingEvent.id);
        await eventService.update(editingEvent.id, eventData);
      } else {
        console.log('EVENTS: Creating new event');
        await eventService.create(eventData);
      }

      console.log('EVENTS: Event saved successfully');
      await loadEvents();
      setEditingEvent(null);
      setShowModal(false);
      alert('Event saved successfully!');
    } catch (error) {
      console.error('EVENTS: Error saving event:', error);
      alert('Failed to save event. Please try again.');
    }
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await eventService.delete(id);
        await loadEvents();
      } catch (error) {
        console.error('Error deleting event:', error);
      }
    }
  };


  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading events...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Events Management</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Add New Event
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-lg shadow">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 dark:bg-slate-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">
                  Event Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
              {events.map((event) => (
                <tr key={event.id} className="hover:bg-slate-50 dark:hover:bg-slate-700">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <EventThumbnail event={event} />
                      <div>
                        <div className="text-sm font-medium text-slate-900 dark:text-white">
                          {event.title}
                        </div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">
                          {event.description?.substring(0, 100)}...
                        </div>
                        <div className="text-xs text-slate-400">
                          Year: {event.year} • {event.location}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-slate-900 dark:text-white">{event.date}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{event.time}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900 dark:text-white">
                    {event.location}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                      onClick={() => handleEdit(event)}
                      className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(event.id)}
                      className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <EventModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingEvent(null);
        }}
        onSubmit={handleSubmit}
        title={editingEvent ? 'Edit Event' : 'Add New Event'}
        initialData={editingEvent}
      />
    </div>
  );
};

export default Events;
