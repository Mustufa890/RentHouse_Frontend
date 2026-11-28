import React, { useEffect, useState } from 'react'
import { CreateProperty } from '../../api/property';
import DashboardLayout from './DashboardLayout';

const PropertyCreate = () => {
    const [form, setForm] = useState({
    title:'', description:'', PropertyType:'House', purpose:'Rent',
    price:'', bedrooms:'', bathrooms:'', areaSize:'', areaUnit:'Square Feet',
    address:'', area:''      
    });

    const [files, setFiles] = useState([]);
    const [previews, setPreviews] = useState([]);
    const [loading, setLoading] = useState(false);

    const [error, setError] = useState('');

    useEffect(()=>{
    const urls = files.map(file => ({
    name: file.name,
    url: URL.createObjectURL(file),
    type: file.type    
    }));
    
    setPreviews(urls);

    return () => {
    urls.forEach(item => URL.revokeObjectURL(item.url));    
    };
    },[files]);

    const handleChange = (e) => {
    setForm({
    ...form,
    [e.target.name]: e.target.value    
    });    
    };

    const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    
    if(selectedFiles.length > 6){
    setError("Maximum 6 files allowed");
    setFiles([]);
    e.target.value = '';
    return;     
    }

    const validFiles = selectedFiles.every(file => 
    ['image/jpeg', 'image/png', 'image/webp',
    'video/mp4', 'video/webm', 'video/quicktime']
    .includes(file.type) &&
    file.size <= 50 * 1024 * 1024    
     );

     if(!validFiles) {
     setError("Invalid file type or file size exceeds 50 MB");
     setFiles([]);
     e.target.value = '';
     return;   
     }

     setError('');
     setFiles(selectedFiles);
    };
    
   const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        setLoading(true);
        setError('');

        const formData = new FormData();

        Object.entries(form).forEach(([key, value]) => {
            formData.append(key, value);
        });

        files.forEach(file => {
            formData.append('media', file, file.name);
        });

        const res = await CreateProperty(formData);

        alert(res.data.message || "Property Created Successfully");

        setForm({
            title: '',
            description: '',
            propertyType: 'House',
            purpose: 'Rent',
            price: '',
            bedrooms: '',
            bathrooms: '',
            areaSize: '',
            areaUnit: 'Square Feet',
            address: '',
            area: ''
        });

        setFiles([]);

    } catch (err) {
        console.error("Property Error:", err);
        console.log("Server Response:", err.response?.data);

        setError(
            err.response?.data?.message ||
            err.response?.data?.error ||
            err.message ||
            'Property Creation Failed'
        );

    } finally {
        setLoading(false);
    }
};


  return (
  <>
  {/* <DashboardLayout  title="Create property" >
  <form onSubmit={handleSubmit}>
    <h2>Property Detail</h2>

   <input name='title' placeholder='Property Tilte' value={form.title}
   onChange={handleChange} required
   />
   <br />
   <textarea name="description" placeholder='Property Description'
   value={form.description} onChange={handleChange}
   />
   <br />
   <label>Property Type</label>
   <select name="propertyType" value={form.PropertyType}
   onChange={handleChange}
   >
   <option value="House">House</option> 
   <option value="Flat">Flat</option> 
   <option value="Apartment">Apartment</option> 
   <option value="Shop">Shop</option> 
   </select>
   <br />
   <label>Purpose</label>
   <select name='purpose' value={form.purpose} onChange={handleChange}>
   <option value="Rent">Rent</option> 
   <option value="Sale">sale</option> 
   </select>
   <br />
   <input type="number" name='price' placeholder='price' value={form.price} 
   onChange={handleChange} min="0" required/>
   <br />
   <input type="number" name='bedrooms' placeholder='bedrooms' value={form.bedrooms} 
   onChange={handleChange} min="0"/>
   <br />
   <input type="number" name='areaSize' placeholder='Area Size' value={form.areaSize} 
   onChange={handleChange} min="0"/>
   <br />
   <select name="areaUnit" value={form.areaUnit} onChange={handleChange}>
                    <option value="Marla">Marla</option>
                    <option value="Square Feet">Square Feet</option>
                    <option value="Square Yards">Square Yards</option>
                </select>
                <br />

                <input name="area" placeholder="Area (e.g. Qasimabad)" value={form.area} onChange={handleChange}
                    required
                />
                <br />

                <input name="address" placeholder="Complete Address" value={form.address} onChange={handleChange}
                    required
                />
                <br />

                <h3>Property Images and Videos</h3>

                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime"
                    multiple
                    onChange={handleFileChange}
                />

                <p>Maximum 6 files, 50 MB per file.</p>

                <div>
                    {previews.map((item, index) => (
                        <div key={index}>
                            {item.type.startsWith('image/') ? (
                                <img
                                    src={item.url}
                                    alt={item.name}
                                    width="150"
                                />
                            ) : (
                                <video
                                    src={item.url}
                                    width="200"
                                    controls
                                />
                            )}
                            <p>{item.name}</p>
                        </div>
                    ))}
                </div>

                {error && <p style={{ color: 'red' }}>{error}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? 'Creating Property...' : 'Create Property'}
                </button>
  </form>
  </DashboardLayout> */}

  <DashboardLayout title="Create property">
  <div className="bg-white min-h-[calc(100vh-140px)] relative overflow-hidden">
    
    {/* Subtle Creative Background Accents */}
    <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
    <div className="absolute bottom-0 -left-24 w-96 h-96 bg-cyan-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

    <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-[0_20px_50px_rgba(8,_112,_184,_0.08)] border border-slate-100 p-6 sm:p-10 relative z-10">
      
      {/* Top Decorative Accent Bar */}
      <div className="w-14 h-1.5 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full mb-4"></div>

      <h2 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 bg-clip-text text-transparent mb-6 tracking-tight">
        Property Detail
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Title & Description */}
        <div className="space-y-4">
          <input
            name="title"
            placeholder="Property Tilte"
            value={form.title}
            onChange={handleChange}
            required
            className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200"
          />

          <textarea
            name="description"
            placeholder="Property Description"
            value={form.description}
            onChange={handleChange}
            rows="4"
            className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200 resize-none"
          />
        </div>

        {/* Property Type & Purpose Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
              Property Type
            </label>
            <select
              name="propertyType"
              value={form.PropertyType}
              onChange={handleChange}
              className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200 cursor-pointer"
            >
              <option value="House">House</option>
              <option value="Flat">Flat</option>
              <option value="Apartment">Apartment</option>
              <option value="Shop">Shop</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
              Purpose
            </label>
            <select
              name="purpose"
              value={form.purpose}
              onChange={handleChange}
              className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200 cursor-pointer"
            >
              <option value="Rent">Rent</option>
              <option value="Sale">sale</option>
            </select>
          </div>
        </div>

        {/* Price, Bedrooms, Area Size & Unit Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <input
            type="number"
            name="price"
            placeholder="price"
            value={form.price}
            onChange={handleChange}
            min="0"
            required
            className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200"
          />

          <input
            type="number"
            name="bedrooms"
            placeholder="bedrooms"
            value={form.bedrooms}
            onChange={handleChange}
            min="0"
            className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200"
          />

          <input
            type="number"
            name="areaSize"
            placeholder="Area Size"
            value={form.areaSize}
            onChange={handleChange}
            min="0"
            className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200"
          />

          <select
            name="areaUnit"
            value={form.areaUnit}
            onChange={handleChange}
            className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200 cursor-pointer"
          >
            <option value="Marla">Marla</option>
            <option value="Square Feet">Square Feet</option>
            <option value="Square Yards">Square Yards</option>
          </select>
        </div>

        {/* Location Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            name="area"
            placeholder="Area (e.g. Qasimabad)"
            value={form.area}
            onChange={handleChange}
            required
            className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200"
          />

          <input
            name="address"
            placeholder="Complete Address"
            value={form.address}
            onChange={handleChange}
            required
            className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200"
          />
        </div>

        {/* Media Upload Box */}
        <div className="p-6 rounded-3xl bg-slate-50/70 border-2 border-dashed border-indigo-200 hover:border-indigo-400 transition-colors">
          <h3 className="text-lg font-bold text-slate-800 mb-1">
            Property Images and Videos
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Maximum 6 files, 50 MB per file.
          </p>

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime"
            multiple
            onChange={handleFileChange}
            className="block w-full text-sm text-slate-600 file:mr-4 file:py-2.5 file:px-5 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-600 file:text-white hover:file:bg-indigo-700 file:cursor-pointer cursor-pointer"
          />

          {/* Previews Grid */}
          {previews.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-5 pt-5 border-t border-slate-200/70">
              {previews.map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-2.5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between"
                >
                  {item.type.startsWith('image/') ? (
                    <img
                      src={item.url}
                      alt={item.name}
                      className="w-full h-32 object-cover rounded-xl"
                    />
                  ) : (
                    <video
                      src={item.url}
                      controls
                      className="w-full h-32 object-cover rounded-xl bg-slate-900"
                    />
                  )}
                  <p className="text-[11px] font-medium text-slate-600 truncate mt-2 px-1">
                    {item.name}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-sm font-medium">
            <p>{error}</p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white font-semibold tracking-wide shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 active:scale-[0.99] transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? 'Creating Property...' : 'Create Property'}
        </button>

      </form>
    </div>
  </div>
</DashboardLayout>

  </>  
  )
}

export default PropertyCreate