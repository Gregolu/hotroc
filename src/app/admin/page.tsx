"use client";

import { useState, useCallback } from "react";
import { Settings, Users, FileText, Mail, Trash2, CheckCircle, AlertCircle, MapPin, Bold, Italic, Strikethrough, List, ListOrdered, Heading1, Heading2, Link as LinkIcon, Unlink, Image as ImageIcon, Eye, TrendingUp } from "lucide-react";
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';

// Mock data for messages
const mockMessages = [
  {
    id: 1,
    firstName: "Jean",
    lastName: "Dupont",
    email: "jean.dupont@example.com",
    subject: "Inscription au club",
    message: "Bonjour, je souhaiterais m'inscrire au club pour la saison prochaine. Quelles sont les démarches ?",
    date: "2024-05-15T10:30:00Z",
    read: false
  },
  {
    id: 2,
    firstName: "Marie",
    lastName: "Martin",
    email: "marie.m@example.com",
    subject: "Question sur les topos",
    message: "Est-ce que le topo de Presles est toujours disponible à la vente ?",
    date: "2024-05-14T14:15:00Z",
    read: true
  },
  {
    id: 3,
    firstName: "Paul",
    lastName: "Bernard",
    email: "p.bernard@example.com",
    subject: "Problème technique site",
    message: "Je n'arrive pas à accéder à la page des actualités depuis mon téléphone.",
    date: "2024-05-12T09:45:00Z",
    read: true
  }
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("messages");
  const [messages, setMessages] = useState(mockMessages);
  const [adminEmail, setAdminEmail] = useState("contact@hotroc.fr");
  const [isSavingEmail, setIsSavingEmail] = useState(false);
  const [emailSaved, setEmailSaved] = useState(false);
  const [actuContent, setActuContent] = useState("");

  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-orange-600 underline hover:text-orange-800',
        },
      }),
      Image.configure({
        allowBase64: true,
        HTMLAttributes: {
          class: 'rounded-lg max-w-full h-auto my-4',
        },
      }),
    ],
    content: '<p>Rédigez votre article ici...</p>',
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-[200px] p-4',
      },
    },
  });

  const addImage = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = async () => {
      if (input.files?.length) {
        const file = input.files[0];
        const reader = new FileReader();
        reader.onload = (e) => {
          if (e.target?.result && editor) {
            editor.chain().focus().setImage({ src: e.target.result as string }).run();
          }
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  }, [editor]);

  const setLink = useCallback(() => {
    if (!editor) return;

    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('URL du lien', previousUrl);

    // cancelled
    if (url === null) {
      return;
    }

    // empty
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }

    // update link
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }, [editor]);

  const markAsRead = (id: number) => {
    setMessages(messages.map(msg => 
      msg.id === id ? { ...msg, read: true } : msg
    ));
  };

  const deleteMessage = (id: number) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce message ?")) {
      setMessages(messages.filter(msg => msg.id !== id));
    }
  };

  const handleSaveEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingEmail(true);
    // Simulate API call
    setTimeout(() => {
      setIsSavingEmail(false);
      setEmailSaved(true);
      setTimeout(() => setEmailSaved(false), 3000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 text-white flex-shrink-0">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-orange-500 tracking-wider uppercase">Admin</h2>
          <p className="text-slate-400 text-sm mt-1">Gestion du site Hot Roc</p>
        </div>
        
        <nav className="mt-6">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`w-full flex items-center px-6 py-3 text-left transition-colors ${
              activeTab === "dashboard" ? "bg-orange-600 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <Settings className="h-5 w-5 mr-3" />
            Tableau de bord
          </button>
          
          <button
            onClick={() => setActiveTab("messages")}
            className={`w-full flex items-center px-6 py-3 text-left transition-colors ${
              activeTab === "messages" ? "bg-orange-600 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <Mail className="h-5 w-5 mr-3" />
            Messages
            {messages.filter(m => !m.read).length > 0 && (
              <span className="ml-auto bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                {messages.filter(m => !m.read).length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("users")}
            className={`w-full flex items-center px-6 py-3 text-left transition-colors ${
              activeTab === "users" ? "bg-orange-600 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <Users className="h-5 w-5 mr-3" />
            Membres
          </button>
          
          <button
            onClick={() => setActiveTab("actus")}
            className={`w-full flex items-center px-6 py-3 text-left transition-colors ${
              activeTab === "actus" || activeTab === "actu-edit" ? "bg-orange-600 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <FileText className="h-5 w-5 mr-3" />
            Actualités
          </button>

          <button
            onClick={() => setActiveTab("topos")}
            className={`w-full flex items-center px-6 py-3 text-left transition-colors ${
              activeTab === "topos" || activeTab === "topo-edit" ? "bg-orange-600 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <FileText className="h-5 w-5 mr-3" />
            Topos
          </button>

          <button
            onClick={() => setActiveTab("settings")}
            className={`w-full flex items-center px-6 py-3 text-left transition-colors ${
              activeTab === "settings" || activeTab === "site-edit" || activeTab === "category-edit" ? "bg-orange-600 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <Settings className="h-5 w-5 mr-3" />
            Paramètres
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        
        {activeTab === "dashboard" && (
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-8">Tableau de bord</h1>

            {/* KPIs sur 1 an */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-base font-semibold text-slate-700">Utilisateurs</h3>
                  <Users className="h-7 w-7 text-blue-500" />
                </div>
                <p className="text-4xl font-bold text-slate-900">1 245</p>
                <p className="text-xs text-slate-400 mt-1">Sur les 12 derniers mois</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-base font-semibold text-slate-700">Pages vues</h3>
                  <Eye className="h-7 w-7 text-green-500" />
                </div>
                <p className="text-4xl font-bold text-slate-900">45 892</p>
                <p className="text-xs text-slate-400 mt-1">Sur les 12 derniers mois</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-base font-semibold text-slate-700">Messages reçus</h3>
                  <Mail className="h-7 w-7 text-orange-500" />
                </div>
                <p className="text-4xl font-bold text-slate-900">328</p>
                <p className="text-xs text-slate-400 mt-1">Sur les 12 derniers mois</p>
              </div>
            </div>

            {/* Top 10 tables */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900">Top 10 Actualités</h3>
                  <span className="flex items-center gap-1 text-xs text-slate-400"><TrendingUp className="h-4 w-4" /> 12 derniers mois</span>
                </div>
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">#</th>
                      <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Titre</th>
                      <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-right">Visites</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      { title: "Sortie falaise à Presles", visits: 1245 },
                      { title: "Inscriptions saison 2024-2025", visits: 980 },
                      { title: "Résultats compétition régionale", visits: 856 },
                      { title: "Fermeture exceptionnelle du mur", visits: 742 },
                      { title: "Nouveaux équipements à Crept", visits: 654 },
                      { title: "Stage initiation en extérieur", visits: 532 },
                      { title: "Assemblée générale annuelle", visits: 489 },
                      { title: "Nettoyage de printemps", visits: 412 },
                      { title: "Soirée tartiflette du club", visits: 385 },
                      { title: "Commande groupée de matériel", visits: 310 },
                    ].map((item, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3 text-slate-400 text-sm font-medium">{i + 1}</td>
                        <td className="px-4 py-3 text-slate-800 text-sm">{item.title}</td>
                        <td className="px-4 py-3 text-slate-600 text-sm text-right font-semibold">{item.visits.toLocaleString('fr-FR')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900">Top 10 Topos</h3>
                  <span className="flex items-center gap-1 text-xs text-slate-400"><TrendingUp className="h-4 w-4" /> 12 derniers mois</span>
                </div>
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">#</th>
                      <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Topo</th>
                      <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-right">Visites</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      { title: "Roc' in Bugey", visits: 3450 },
                      { title: "Presles", visits: 2890 },
                      { title: "Crept", visits: 2100 },
                      { title: "Contrevoz", visits: 1850 },
                      { title: "Virieu-le-Grand", visits: 1420 },
                      { title: "Cerdon", visits: 1150 },
                      { title: "Lhuis", visits: 980 },
                      { title: "Peyrieu", visits: 840 },
                      { title: "Innimond", visits: 720 },
                      { title: "Ambronay", visits: 650 },
                    ].map((item, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3 text-slate-400 text-sm font-medium">{i + 1}</td>
                        <td className="px-4 py-3 text-slate-800 text-sm">{item.title}</td>
                        <td className="px-4 py-3 text-slate-600 text-sm text-right font-semibold">{item.visits.toLocaleString('fr-FR')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "messages" && (
          <div>
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <h1 className="text-3xl font-bold text-slate-900">Gestion des Messages</h1>
              
              {/* Email Configuration */}
              <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 flex-1 max-w-md">
                <h3 className="text-sm font-semibold text-slate-700 mb-2 flex items-center">
                  <Settings className="h-4 w-4 mr-2" />
                  Email de réception des formulaires
                </h3>
                <form onSubmit={handleSaveEmail} className="flex gap-2">
                  <input
                    type="email"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                    required
                  />
                  <button
                    type="submit"
                    disabled={isSavingEmail}
                    className="px-4 py-2 bg-slate-900 text-white text-sm rounded-md hover:bg-slate-800 transition-colors disabled:opacity-70"
                  >
                    {isSavingEmail ? "..." : "Enregistrer"}
                  </button>
                </form>
                {emailSaved && (
                  <p className="text-green-600 text-xs mt-2 flex items-center">
                    <CheckCircle className="h-3 w-3 mr-1" /> Email mis à jour avec succès
                  </p>
                )}
              </div>
            </div>

            {/* Messages List */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              {messages.length === 0 ? (
                <div className="p-10 text-center text-slate-500">
                  <Mail className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p>Aucun message pour le moment.</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-200">
                  {messages.map((msg) => (
                    <div 
                      key={msg.id} 
                      className={`p-6 transition-colors ${!msg.read ? 'bg-orange-50/50' : 'hover:bg-slate-50'}`}
                    >
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            {!msg.read && (
                              <span className="h-2.5 w-2.5 bg-orange-500 rounded-full inline-block"></span>
                            )}
                            <h3 className={`text-lg ${!msg.read ? 'font-bold text-slate-900' : 'font-semibold text-slate-700'}`}>
                              {msg.subject}
                            </h3>
                            <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                              {new Date(msg.date).toLocaleDateString('fr-FR', { 
                                day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' 
                              })}
                            </span>
                          </div>
                          
                          <div className="text-sm text-slate-600 mb-3 font-medium">
                            De: {msg.firstName} {msg.lastName} &lt;<a href={`mailto:${msg.email}`} className="text-orange-600 hover:underline">{msg.email}</a>&gt;
                          </div>
                          
                          <p className="text-slate-700 whitespace-pre-wrap bg-slate-50 p-4 rounded-lg border border-slate-100">
                            {msg.message}
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-2 md:flex-col">
                          {!msg.read && (
                            <button 
                              onClick={() => markAsRead(msg.id)}
                              className="px-3 py-1.5 text-xs font-medium text-orange-700 bg-orange-100 hover:bg-orange-200 rounded-md transition-colors w-full text-center"
                            >
                              Marquer lu
                            </button>
                          )}
                          <button 
                            onClick={() => deleteMessage(msg.id)}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                            title="Supprimer"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "users" && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold text-slate-900">Gestion des Membres</h1>
              <button className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
                + Ajouter un membre
              </button>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="p-4 font-semibold text-slate-700">Nom</th>
                    <th className="p-4 font-semibold text-slate-700">Email</th>
                    <th className="p-4 font-semibold text-slate-700">Rôle</th>
                    <th className="p-4 font-semibold text-slate-700">Statut</th>
                    <th className="p-4 font-semibold text-slate-700 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {[
                    { id: 1, name: "Bruno FARA", email: "bruno@hotroc.fr", role: "Président", status: "Actif" },
                    { id: 2, name: "Jean Dupont", email: "jean@example.com", role: "Membre", status: "Actif" },
                    { id: 3, name: "Marie Martin", email: "marie@example.com", role: "Membre", status: "Inactif" },
                  ].map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-4 text-slate-900 font-medium">{user.name}</td>
                      <td className="p-4 text-slate-600">{user.email}</td>
                      <td className="p-4 text-slate-600">{user.role}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${user.status === 'Actif' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button className="text-orange-600 hover:underline text-sm mr-3">Modifier</button>
                        <button className="text-red-600 hover:underline text-sm">Supprimer</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "actus" && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold text-slate-900">Gestion des Actualités</h1>
              <button 
                onClick={() => setActiveTab("actu-edit")}
                className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
              >
                + Créer une actualité
              </button>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="p-4 font-semibold text-slate-700">Titre</th>
                    <th className="p-4 font-semibold text-slate-700">Catégorie</th>
                    <th className="p-4 font-semibold text-slate-700">Auteur</th>
                    <th className="p-4 font-semibold text-slate-700">Date</th>
                    <th className="p-4 font-semibold text-slate-700">Statut</th>
                    <th className="p-4 font-semibold text-slate-700 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {[
                    { id: 1, title: "Sortie falaise ce weekend", category: "Sortie Club", author: "Bruno FARA", date: "12 Mai 2024", status: "Publié" },
                    { id: 2, title: "Fermeture du mur", category: "Information", author: "Jean Dupont", date: "15 Mai 2024", status: "Brouillon" },
                  ].map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-4 text-slate-900 font-medium">{item.title}</td>
                      <td className="p-4 text-slate-600">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          item.category === 'Sortie Club' ? 'bg-green-100 text-green-800' : 'bg-purple-100 text-purple-800'
                        }`}>
                          {item.category}
                        </span>
                      </td>
                      <td className="p-4 text-slate-600">{item.author}</td>
                      <td className="p-4 text-slate-600">{item.date}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${item.status === 'Publié' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button 
                          onClick={() => setActiveTab("actu-edit")}
                          className="text-orange-600 hover:underline text-sm mr-3"
                        >
                          Modifier
                        </button>
                        <button className="text-red-600 hover:underline text-sm">Supprimer</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "actu-edit" && (
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center mb-8">
              <button 
                onClick={() => setActiveTab("actus")}
                className="mr-4 text-slate-500 hover:text-slate-900 transition-colors"
              >
                ← Retour
              </button>
              <h1 className="text-3xl font-bold text-slate-900">Ajouter / Modifier une Actualité</h1>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <form className="space-y-6">
                <div>
                  <label htmlFor="actu-title" className="block text-sm font-medium text-slate-700 mb-1">Titre de l'actualité *</label>
                  <input
                    type="text"
                    id="actu-title"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                    placeholder="Ex: Sortie falaise ce weekend"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label htmlFor="actu-category" className="block text-sm font-medium text-slate-700 mb-1">Catégorie *</label>
                    <select
                      id="actu-category"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-white"
                    >
                      <option value="">Sélectionner...</option>
                      <option value="evenement">Événement</option>
                      <option value="competition">Compétition</option>
                      <option value="sortie">Sortie Club</option>
                      <option value="info">Information</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="actu-author" className="block text-sm font-medium text-slate-700 mb-1">Auteur *</label>
                    <select
                      id="actu-author"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-white"
                    >
                      <option value="bruno">Bruno FARA</option>
                      <option value="jean">Jean Dupont</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="actu-date" className="block text-sm font-medium text-slate-700 mb-1">Date de publication *</label>
                    <input
                      type="date"
                      id="actu-date"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Image de couverture</label>
                  <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
                    <div className="space-y-1 text-center">
                      <FileText className="mx-auto h-12 w-12 text-slate-400" />
                      <div className="flex text-sm text-slate-600 justify-center">
                        <label htmlFor="image-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-orange-600 hover:text-orange-500 focus-within:outline-none">
                          <span>Téléverser une image</span>
                          <input id="image-upload" name="image-upload" type="file" className="sr-only" accept="image/*" />
                        </label>
                        <p className="pl-1">ou glisser-déposer</p>
                      </div>
                      <p className="text-xs text-slate-500">PNG, JPG, GIF jusqu'à 5MB</p>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="actu-content" className="block text-sm font-medium text-slate-700 mb-1">Contenu de l'article *</label>
                  <div className="bg-white rounded-lg border border-slate-300 overflow-hidden">
                    <div className="flex flex-wrap items-center gap-1 p-2 border-b border-slate-200 bg-slate-50">
                      <button
                        type="button"
                        onClick={() => editor?.chain().focus().toggleBold().run()}
                        className={`p-2 rounded hover:bg-slate-200 transition-colors ${editor?.isActive('bold') ? 'bg-slate-200 text-orange-600' : 'text-slate-700'}`}
                        title="Gras"
                      >
                        <Bold className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => editor?.chain().focus().toggleItalic().run()}
                        className={`p-2 rounded hover:bg-slate-200 transition-colors ${editor?.isActive('italic') ? 'bg-slate-200 text-orange-600' : 'text-slate-700'}`}
                        title="Italique"
                      >
                        <Italic className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => editor?.chain().focus().toggleStrike().run()}
                        className={`p-2 rounded hover:bg-slate-200 transition-colors ${editor?.isActive('strike') ? 'bg-slate-200 text-orange-600' : 'text-slate-700'}`}
                        title="Barré"
                      >
                        <Strikethrough className="w-4 h-4" />
                      </button>
                      <div className="w-px h-6 bg-slate-300 mx-1"></div>
                      <button
                        type="button"
                        onClick={() => editor?.chain().focus().toggleHeading({ level: 1 }).run()}
                        className={`p-2 rounded hover:bg-slate-200 transition-colors ${editor?.isActive('heading', { level: 1 }) ? 'bg-slate-200 text-orange-600' : 'text-slate-700'}`}
                        title="Titre 1"
                      >
                        <Heading1 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
                        className={`p-2 rounded hover:bg-slate-200 transition-colors ${editor?.isActive('heading', { level: 2 }) ? 'bg-slate-200 text-orange-600' : 'text-slate-700'}`}
                        title="Titre 2"
                      >
                        <Heading2 className="w-4 h-4" />
                      </button>
                      <div className="w-px h-6 bg-slate-300 mx-1"></div>
                      <button
                        type="button"
                        onClick={() => editor?.chain().focus().toggleBulletList().run()}
                        className={`p-2 rounded hover:bg-slate-200 transition-colors ${editor?.isActive('bulletList') ? 'bg-slate-200 text-orange-600' : 'text-slate-700'}`}
                        title="Liste à puces"
                      >
                        <List className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => editor?.chain().focus().toggleOrderedList().run()}
                        className={`p-2 rounded hover:bg-slate-200 transition-colors ${editor?.isActive('orderedList') ? 'bg-slate-200 text-orange-600' : 'text-slate-700'}`}
                        title="Liste numérotée"
                      >
                        <ListOrdered className="w-4 h-4" />
                      </button>
                      <div className="w-px h-6 bg-slate-300 mx-1"></div>
                      <button
                        type="button"
                        onClick={setLink}
                        className={`p-2 rounded hover:bg-slate-200 transition-colors ${editor?.isActive('link') ? 'bg-slate-200 text-orange-600' : 'text-slate-700'}`}
                        title="Ajouter un lien"
                      >
                        <LinkIcon className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => editor?.chain().focus().unsetLink().run()}
                        disabled={!editor?.isActive('link')}
                        className={`p-2 rounded hover:bg-slate-200 transition-colors ${!editor?.isActive('link') ? 'opacity-50 cursor-not-allowed' : 'text-slate-700'}`}
                        title="Supprimer le lien"
                      >
                        <Unlink className="w-4 h-4" />
                      </button>
                      <div className="w-px h-6 bg-slate-300 mx-1"></div>
                      <button
                        type="button"
                        onClick={addImage}
                        className="p-2 rounded hover:bg-slate-200 transition-colors text-slate-700"
                        title="Ajouter une image"
                      >
                        <ImageIcon className="w-4 h-4" />
                      </button>
                    </div>
                    <EditorContent editor={editor} className="min-h-[200px] cursor-text" />
                  </div>
                </div>

                <div>
                  <label htmlFor="actu-status" className="block text-sm font-medium text-slate-700 mb-1">Statut</label>
                  <select
                    id="actu-status"
                    className="w-full md:w-1/3 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-white"
                  >
                    <option value="brouillon">Brouillon</option>
                    <option value="publie">Publié</option>
                  </select>
                </div>

                <div className="pt-6 border-t border-slate-200 flex justify-end gap-4">
                  <button 
                    type="button"
                    onClick={() => setActiveTab("actus")}
                    className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Annuler
                  </button>
                  <button 
                    type="button"
                    onClick={() => {
                      alert("Actualité enregistrée avec succès !");
                      setActiveTab("actus");
                    }}
                    className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-bold"
                  >
                    Enregistrer l'actualité
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {activeTab === "topos" && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold text-slate-900">Gestion des Topos</h1>
              <button 
                onClick={() => setActiveTab("topo-edit")}
                className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
              >
                + Ajouter un topo
              </button>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="p-4 font-semibold text-slate-700">Titre</th>
                    <th className="p-4 font-semibold text-slate-700">Site</th>
                    <th className="p-4 font-semibold text-slate-700">Date</th>
                    <th className="p-4 font-semibold text-slate-700">Fichier</th>
                    <th className="p-4 font-semibold text-slate-700">Statut</th>
                    <th className="p-4 font-semibold text-slate-700 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {[
                    { id: 1, title: "Mise à jour Roc’in Bugey", site: "Bugey (Ain)", date: "12 Mai 2024", file: "bugey_maj_2024.pdf", status: "Publié" },
                    { id: 2, title: "Topo Presles - Secteur Chrysanthèmes", site: "Presles (Vercors)", date: "20 Août 2023", file: "presles_chrysanthemes.pdf", status: "Brouillon" },
                    { id: 3, title: "Ancien Topo Bugey", site: "Bugey (Ain)", date: "10 Jan 2020", file: "bugey_v1.pdf", status: "Supprimé" },
                  ].map((item) => (
                    <tr key={item.id} className={`hover:bg-slate-50 transition-colors ${item.status === 'Supprimé' ? 'opacity-50' : ''}`}>
                      <td className="p-4 text-slate-900 font-medium">{item.title}</td>
                      <td className="p-4 text-slate-600">{item.site}</td>
                      <td className="p-4 text-slate-600">{item.date}</td>
                      <td className="p-4">
                        <span className="inline-flex items-center px-2 py-1 text-xs font-semibold rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                          <FileText className="h-3 w-3 mr-1" />
                          {item.file}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          item.status === 'Publié' ? 'bg-green-100 text-green-700' : 
                          item.status === 'Brouillon' ? 'bg-yellow-100 text-yellow-700' : 
                          'bg-red-100 text-red-700'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button 
                          onClick={() => setActiveTab("topo-edit")}
                          className="text-orange-600 hover:underline text-sm mr-3"
                        >
                          Modifier
                        </button>
                        {item.status !== 'Supprimé' && (
                          <button className="text-red-600 hover:underline text-sm">Supprimer</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "topo-edit" && (
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center mb-8">
              <button 
                onClick={() => setActiveTab("topos")}
                className="mr-4 text-slate-500 hover:text-slate-900 transition-colors"
              >
                ← Retour
              </button>
              <h1 className="text-3xl font-bold text-slate-900">Ajouter / Modifier un Topo</h1>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <form className="space-y-6">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-slate-700 mb-1">Titre du topo *</label>
                  <input
                    type="text"
                    id="title"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                    placeholder="Ex: Mise à jour Roc'in Bugey"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="site" className="block text-sm font-medium text-slate-700 mb-1">Site d'escalade *</label>
                    <select
                      id="site"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-white"
                    >
                      <option value="">Sélectionner un site...</option>
                      <option value="Bugey (Ain)">Bugey (Ain)</option>
                      <option value="Presles (Vercors)">Presles (Vercors)</option>
                      <option value="Les cournouses (Vercors)">Les cournouses (Vercors)</option>
                      <option value="La Jonte">La Jonte</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="date" className="block text-sm font-medium text-slate-700 mb-1">Date de mise à jour *</label>
                    <input
                      type="date"
                      id="date"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                  <textarea
                    id="description"
                    rows={4}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all resize-none"
                    placeholder="Description des voies, secteurs concernés..."
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Fichier PDF *</label>
                  <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
                    <div className="space-y-1 text-center">
                      <FileText className="mx-auto h-12 w-12 text-slate-400" />
                      <div className="flex text-sm text-slate-600 justify-center">
                        <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-orange-600 hover:text-orange-500 focus-within:outline-none">
                          <span>Téléverser un fichier</span>
                          <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".pdf" />
                        </label>
                        <p className="pl-1">ou glisser-déposer</p>
                      </div>
                      <p className="text-xs text-slate-500">PDF jusqu'à 10MB</p>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="status" className="block text-sm font-medium text-slate-700 mb-1">Statut de publication</label>
                  <select
                    id="status"
                    className="w-full md:w-1/3 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-white"
                  >
                    <option value="brouillon">Brouillon (Non visible)</option>
                    <option value="publie">Publié (Visible par tous)</option>
                    <option value="supprime">Supprimé (Archivé)</option>
                  </select>
                </div>

                <div className="pt-6 border-t border-slate-200 flex justify-end gap-4">
                  <button 
                    type="button"
                    onClick={() => setActiveTab("topos")}
                    className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Annuler
                  </button>
                  <button 
                    type="button"
                    onClick={() => {
                      alert("Topo enregistré avec succès !");
                      setActiveTab("topos");
                    }}
                    className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-bold"
                  >
                    Enregistrer le topo
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-8">Paramètres</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Gestion des Sites */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-slate-800">Sites d'escalade</h2>
                  <button 
                    onClick={() => setActiveTab("site-edit")}
                    className="px-3 py-1.5 bg-orange-600 text-white text-sm rounded-lg hover:bg-orange-700 transition-colors"
                  >
                    + Ajouter
                  </button>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="p-4 font-semibold text-slate-700">Nom du site</th>
                        <th className="p-4 font-semibold text-slate-700">Région</th>
                        <th className="p-4 font-semibold text-slate-700 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {[
                        { id: 1, name: "Bugey", region: "Ain" },
                        { id: 2, name: "Presles", region: "Vercors" },
                        { id: 3, name: "Les cournouses", region: "Vercors" },
                        { id: 4, name: "La Jonte", region: "Lozère" },
                      ].map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                          <td className="p-4 text-slate-900 font-medium">{item.name}</td>
                          <td className="p-4 text-slate-600">{item.region}</td>
                          <td className="p-4 text-right">
                            <button 
                              onClick={() => setActiveTab("site-edit")}
                              className="text-orange-600 hover:underline text-sm mr-3"
                            >
                              Modifier
                            </button>
                            <button className="text-red-600 hover:underline text-sm">Supprimer</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Gestion des Catégories d'Actualités */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-slate-800">Catégories d'actualités</h2>
                  <button 
                    onClick={() => setActiveTab("category-edit")}
                    className="px-3 py-1.5 bg-orange-600 text-white text-sm rounded-lg hover:bg-orange-700 transition-colors"
                  >
                    + Ajouter
                  </button>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="p-4 font-semibold text-slate-700">Nom de la catégorie</th>
                        <th className="p-4 font-semibold text-slate-700">Couleur</th>
                        <th className="p-4 font-semibold text-slate-700 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {[
                        { id: 1, name: "Événement", color: "bg-blue-100 text-blue-800" },
                        { id: 2, name: "Compétition", color: "bg-red-100 text-red-800" },
                        { id: 3, name: "Sortie Club", color: "bg-green-100 text-green-800" },
                        { id: 4, name: "Information", color: "bg-purple-100 text-purple-800" },
                      ].map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                          <td className="p-4 text-slate-900 font-medium">{item.name}</td>
                          <td className="p-4">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${item.color}`}>
                              Aperçu
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            <button 
                              onClick={() => setActiveTab("category-edit")}
                              className="text-orange-600 hover:underline text-sm mr-3"
                            >
                              Modifier
                            </button>
                            <button className="text-red-600 hover:underline text-sm">Supprimer</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "site-edit" && (
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center mb-8">
              <button 
                onClick={() => setActiveTab("settings")}
                className="mr-4 text-slate-500 hover:text-slate-900 transition-colors"
              >
                ← Retour
              </button>
              <h1 className="text-3xl font-bold text-slate-900">Ajouter / Modifier un Site</h1>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <form className="space-y-6">
                <div>
                  <label htmlFor="site-name" className="block text-sm font-medium text-slate-700 mb-1">Nom du site *</label>
                  <input
                    type="text"
                    id="site-name"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                    placeholder="Ex: Bugey"
                  />
                </div>

                <div>
                  <label htmlFor="site-region" className="block text-sm font-medium text-slate-700 mb-1">Région / Département *</label>
                  <input
                    type="text"
                    id="site-region"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                    placeholder="Ex: Ain"
                  />
                </div>

                <div>
                  <label htmlFor="site-description" className="block text-sm font-medium text-slate-700 mb-1">Description du site</label>
                  <textarea
                    id="site-description"
                    rows={4}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all resize-none"
                    placeholder="Informations générales sur le site..."
                  ></textarea>
                </div>

                <div className="pt-6 border-t border-slate-200 flex justify-end gap-4">
                  <button 
                    type="button"
                    onClick={() => setActiveTab("settings")}
                    className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Annuler
                  </button>
                  <button 
                    type="button"
                    onClick={() => {
                      alert("Site enregistré avec succès !");
                      setActiveTab("settings");
                    }}
                    className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-bold"
                  >
                    Enregistrer le site
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {activeTab === "category-edit" && (
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center mb-8">
              <button 
                onClick={() => setActiveTab("settings")}
                className="mr-4 text-slate-500 hover:text-slate-900 transition-colors"
              >
                ← Retour
              </button>
              <h1 className="text-3xl font-bold text-slate-900">Ajouter / Modifier une Catégorie</h1>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <form className="space-y-6">
                <div>
                  <label htmlFor="category-name" className="block text-sm font-medium text-slate-700 mb-1">Nom de la catégorie *</label>
                  <input
                    type="text"
                    id="category-name"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                    placeholder="Ex: Événement"
                  />
                </div>

                <div>
                  <label htmlFor="category-color" className="block text-sm font-medium text-slate-700 mb-1">Couleur du badge *</label>
                  <select
                    id="category-color"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-white"
                  >
                    <option value="blue">Bleu</option>
                    <option value="red">Rouge</option>
                    <option value="green">Vert</option>
                    <option value="purple">Violet</option>
                    <option value="orange">Orange</option>
                    <option value="gray">Gris</option>
                  </select>
                </div>

                <div className="pt-6 border-t border-slate-200 flex justify-end gap-4">
                  <button 
                    type="button"
                    onClick={() => setActiveTab("settings")}
                    className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Annuler
                  </button>
                  <button 
                    type="button"
                    onClick={() => {
                      alert("Catégorie enregistrée avec succès !");
                      setActiveTab("settings");
                    }}
                    className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-bold"
                  >
                    Enregistrer la catégorie
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
