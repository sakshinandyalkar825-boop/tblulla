import React, { useState, useEffect } from 'react';
import ProjectModal from '../components/ProjectModal';
import { projectService, uploadFile } from '../services/firebaseService';

const mapProjectStorageUrlToLocal = (url) => {
  if (!url || typeof url !== 'string') return '';
  const u = url.toLowerCase();
  if (u.includes('shiku') || u.includes('dsc_0186')) return '/events/shiku-anande-2014/shiku-anande-1.jpg';
  if (u.includes('dsc_0343')) return '/events/shiku-anande-2014/shiku-anande-2.jpg';
  if (u.includes('dsc_0308')) return '/events/shiku-anande-2014/shiku-anande-3.jpg';
  if (u.includes('wa0021')) return '/events/wachu-lihu-2020/wachu-lihu-1.jpg';
  if (u.includes('wa0004')) return '/events/wachu-lihu-2020/wachu-lihu-2.jpg';
  if (u.includes('wa0002') && u.includes('hostel')) return '/events/hostel/hostel-1.jpg';
  if (u.includes('picture1')) return '/events/namo-dnyanay-2015/namo-dnyanay-1.jpg';
  if (u.includes('sanitory')) return '/projects/sanitary-napkin/sanitory-napkin.jpeg';
  if (u.includes('abhyang')) return '/projects/abhyang-snan/abhyangsnan.jpeg';
  if (u.includes('aarogyasakhi2')) return '/projects/aarogyasakhi/aarogyasakhi-2.jpeg';
  if (u.includes('aarogyasakhi')) return '/projects/aarogyasakhi/aarogyasakhi-1.jpeg';
  if (u.includes('wa0014')) return '/projects/masik-sakhi/masik-sakhi-1.jpg';
  if (u.includes('wa0024')) return '/projects/masik-sakhi/masik-sakhi-2.jpg';
  if (u.includes('wa0010')) return '/projects/account-basic-course/account-basic-1.jpg';
  if (u.includes('wa0011')) return '/projects/account-basic-course/account-basic-2.jpg';
  if (u.includes('8dedcaf0')) return '/projects/bharatiya-samaj-seva-kendra/bharatiya-samaj-1.jpg';
  if (u.includes('53f1e9f4')) return '/projects/bharatiya-samaj-seva-kendra/bharatiya-samaj-2.jpg';
  if (u.includes('dsc_3974')) return '/projects/honorable-chief-minister/chief-minister-1.jpg';
  if (u.includes('pm') && (u.includes('leter') || u.includes('letter'))) return '/projects/honorable-chief-minister/chief-minister-2.jpg';
  if (u.includes('wa0003') || u.includes('wa0002')) return '/events/shikshan-maza-vasa-2021/shikshan-maza-vasa-1.jpg';
  if (u.includes('firebasestorage.googleapis.com') && u.includes('kaschool-673ab')) {
    return '/events/shiku-anande-2014/shiku-anande-1.jpg';
  }
  return url;
};

const getProjectImage = (project) => {
  // 1. Try images array or imageUrl or image
  let rawUrl = (project.images && project.images.length > 0)
    ? project.images[0]
    : (project.imageUrl || project.image || null);

  if (rawUrl) {
    rawUrl = mapProjectStorageUrlToLocal(rawUrl);
  }

  // 2. Fallback matching known project titles to public events photos
  if (!rawUrl) {
    const title = (project.title || '').toLowerCase();
    if (title.includes('healthcare') || title.includes('swargaratha') || title.includes('hospital') || title.includes('affordable')) {
      rawUrl = '/events/healthcare-era-2025/healthcare-era-1.jpg';
    } else if (title.includes('anaemia') || title.includes('haemoglobin')) {
      rawUrl = '/events/anaemia-checking-2022/anaemia-checking-1.jpg';
    } else if (title.includes('eye') || title.includes('check up') || title.includes('checkup')) {
      rawUrl = '/events/eye-checkup-2022/eye-checkup-1.jpg';
    } else if (title.includes('shiku') && title.includes('2014')) {
      rawUrl = '/events/shiku-anande-2014/shiku-anande-1.jpg';
    } else if (title.includes('library') || title.includes('abhyasika')) {
      rawUrl = '/events/library-abhyasika-2023/library-abhyasika-1.jpg';
    } else if (title.includes('hostel')) {
      rawUrl = '/events/hostel/hostel-1.jpg';
    } else if (title.includes('wachu') || title.includes('lihu')) {
      rawUrl = '/events/wachu-lihu-2020/wachu-lihu-1.jpg';
    } else if (title.includes('upanayan')) {
      rawUrl = '/events/upanayan-ceremony-2025/upanayan-ceremony-1.jpg';
    }
  }

  if (!rawUrl) return null;

  if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://') || rawUrl.startsWith('data:')) {
    return rawUrl;
  }

  const cleanPath = rawUrl.startsWith('/') ? rawUrl : `/${rawUrl}`;
  if (cleanPath.startsWith('/admin/')) return cleanPath;
  const publicUrl = process.env.PUBLIC_URL || '/admin';
  const prefix = publicUrl.endsWith('/') ? publicUrl.slice(0, -1) : publicUrl;
  return `${prefix}${cleanPath}`;
};

const ProjectThumbnail = ({ project }) => {
  const [imgError, setImgError] = useState(false);
  const src = getProjectImage(project);

  if (!src || imgError) {
    const initial = project.title ? project.title.trim().charAt(0).toUpperCase() : 'P';
    return (
      <div className="w-12 h-12 rounded-lg bg-indigo-50 dark:bg-slate-700 border border-indigo-200 dark:border-slate-600 flex items-center justify-center mr-3 flex-shrink-0 text-indigo-600 dark:text-indigo-400 font-bold text-base shadow-sm">
        {initial}
      </div>
    );
  }

  return (
    <div className="relative mr-3 flex-shrink-0">
      <img
        src={src}
        alt={project.title}
        onError={(e) => {
          const currentSrc = e.currentTarget.src;
          if (currentSrc.includes('/admin/')) {
            e.currentTarget.src = currentSrc.replace('/admin/', '/');
          } else {
            setImgError(true);
          }
        }}
        className="w-12 h-12 rounded-lg object-cover border border-slate-200 dark:border-slate-700 shadow-sm"
      />
      {project.images && project.images.length > 1 && (
        <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow">
          {project.images.length}
        </span>
      )}
    </div>
  );
};

const OurProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const projectsData = await projectService.getAll();
      setProjects(projectsData);
    } catch (error) {
      console.error('Error loading projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      console.log('OUR_PROJECTS: Starting handleSubmit with formData:', formData);

      let uploadedImageUrls = [];
      let existingImageUrls = formData.existingImages || [];

      // Handle multiple new image uploads
      if (formData.images && formData.images.length > 0) {
        console.log('OUR_PROJECTS: Uploading', formData.images.length, 'new images');

        for (let i = 0; i < formData.images.length; i++) {
          const file = formData.images[i];
          try {
            const fileName = `our projects/${file.name}`;
            console.log('OUR_PROJECTS: Uploading file:', fileName);
            const downloadURL = await uploadFile(file, fileName);
            console.log('OUR_PROJECTS: Successfully uploaded:', downloadURL);
            uploadedImageUrls.push(downloadURL);
          } catch (uploadError) {
            console.error('OUR_PROJECTS: Error uploading image:', uploadError);
            const errorMsg = uploadError?.code === 'storage/unauthorized'
              ? 'Permission Denied (storage/unauthorized):\nFirebase Storage rules are blocking the upload.\nGo to Firebase Console (kaschool-673ab) -> Storage -> Rules and set "allow read, write: if true;".'
              : (uploadError?.message || 'Please try again.');
            alert(`Failed to upload image ${file.name}:\n\n${errorMsg}`);
            return;
          }
        }
      }

      // Combine existing and new images
      const allImages = [...existingImageUrls, ...uploadedImageUrls];
      console.log('OUR_PROJECTS: All images combined:', allImages);

      // Set primary image for backward compatibility
      const primaryImage = allImages.length > 0 ? allImages[0] : '';

      const projectData = {
        title: formData.title,
        category: formData.category,
        description: formData.description,
        status: formData.status || 'planning',
        budget: formData.budget ? String(formData.budget).replace(/\$/g, '').trim() : '',
        progress: formData.progress || 0,
        startDate: formData.startDate || new Date().toISOString().split('T')[0],
        endDate: formData.endDate || new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
        location: formData.location ? formData.location.trim() : '',
        beneficiaries: formData.beneficiaries || 0,
        imageUrl: primaryImage, // Keep for backward compatibility
        images: allImages // New multiple images array
      };

      console.log('OUR_PROJECTS: Final project data:', projectData);

      if (editingProject) {
        console.log('OUR_PROJECTS: Updating existing project:', editingProject.id);
        await projectService.update(editingProject.id, projectData);
      } else {
        console.log('OUR_PROJECTS: Creating new project');
        await projectService.create(projectData);
      }

      console.log('OUR_PROJECTS: Project saved successfully');
      await loadProjects();
      setEditingProject(null);
      setShowModal(false);
      alert('Project saved successfully!');
    } catch (error) {
      console.error('OUR_PROJECTS: Error saving project:', error);
      alert('Failed to save project. Please try again.');
    }
  };

  const handleEdit = (project) => {
    setEditingProject(project);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await projectService.delete(id);
        await loadProjects();
      } catch (error) {
        console.error('Error deleting project:', error);
      }
    }
  };


  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading projects...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Projects Management</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Add Project
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-lg shadow">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 dark:bg-slate-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">
                  Project Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
              {projects.map((project) => (
                <tr key={project.id} className="hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-start sm:items-center">
                      <ProjectThumbnail project={project} />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-slate-900 dark:text-white">
                          {project.title}
                        </div>
                        {project.description && (
                          <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                            {project.description}
                          </div>
                        )}
                        <div className="text-xs text-slate-400 flex flex-wrap items-center gap-3 mt-1.5">
                          {project.location && project.location !== 'To be determined' && (
                            <span className="inline-flex items-center gap-1">
                              📍 {project.location}
                            </span>
                          )}
                          {project.beneficiaries && Number(project.beneficiaries) > 0 && (
                            <span className="inline-flex items-center gap-1">
                              👥 {project.beneficiaries} beneficiaries
                            </span>
                          )}
                          {project.startDate && (
                            <span className="inline-flex items-center gap-1">
                              🗓️ {project.startDate}
                            </span>
                          )}
                          {project.budget && project.budget !== '$0' && project.budget !== '0' && (
                            <span className="inline-flex items-center gap-1">
                              💰 {String(project.budget).replace(/\$/g, '').trim()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2.5 py-1 text-xs font-semibold rounded-full ${project.category === 'Health Care'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300'
                      : project.category === 'Shiku Anande'
                        ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300'
                        : project.category === 'Natural Calamities'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
                          : project.category === 'Literacy'
                            ? 'bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300'
                            : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                      }`}>
                      {project.category || 'General'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                      onClick={() => handleEdit(project)}
                      className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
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

      <ProjectModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingProject(null);
        }}
        onSubmit={handleSubmit}
        title={editingProject ? 'Edit Project' : 'Add Project'}
        initialData={editingProject}
      />
    </div>
  );
};

export default OurProjects;
