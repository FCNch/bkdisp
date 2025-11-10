
import React from 'react';

const SettingsPage: React.FC = () => {
  const SettingsSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-8">
      <h3 className="text-xl font-semibold text-text-primary mb-4 pb-2 border-b border-slate-700">{title}</h3>
      <div className="space-y-4">{children}</div>
    </div>
  );

  const SettingsInput: React.FC<{ label: string; type: string; value: string; placeholder?: string }> = ({ label, type, value, placeholder }) => (
    <div>
      <label className="block text-sm font-medium text-text-secondary mb-1">{label}</label>
      <input
        type={type}
        defaultValue={value}
        placeholder={placeholder}
        className="w-full max-w-md bg-primary border border-slate-600 rounded-md py-2 px-3 text-text-primary focus:ring-2 focus:ring-accent focus:outline-none"
      />
    </div>
  );

  const SettingsToggle: React.FC<{ label: string; description: string; enabled: boolean }> = ({ label, description, enabled }) => (
      <div className="flex justify-between items-center max-w-md">
          <div>
              <p className="font-medium text-text-primary">{label}</p>
              <p className="text-sm text-text-secondary">{description}</p>
          </div>
          <div className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${enabled ? 'bg-accent' : 'bg-slate-600'}`}>
              <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`}/>
          </div>
      </div>
  );
  
  return (
    <div className="bg-secondary p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-text-primary mb-6">System Settings</h2>
      
      <SettingsSection title="Profile">
        <SettingsInput label="Admin Name" type="text" value="Admin User" />
        <SettingsInput label="Admin Email" type="email" value="admin@aetherisp.com" />
      </SettingsSection>

      <SettingsSection title="MikroTik API">
        <SettingsInput label="Router API Host" type="text" value="192.168.88.1" />
        <SettingsInput label="API Username" type="text" value="admin_api" />
        <SettingsInput label="API Password" type="password" value="••••••••••" />
      </SettingsSection>

      <SettingsSection title="Notifications">
        <SettingsToggle label="Email Notifications" description="Enable for overdue invoices" enabled={true} />
        <SettingsToggle label="Push Notifications" description="Enable for critical network alerts" enabled={false} />
      </SettingsSection>

      <div className="flex justify-end mt-6">
        <button className="bg-accent text-white font-bold py-2 px-6 rounded-lg hover:bg-sky-400 transition-colors">
            Save Changes
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;
