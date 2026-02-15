import React, { useState } from 'react';

export default function ShoppingListApp() {
  const [currentUser, setCurrentUser] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [users, setUsers] = useState([]);
  const [shoppingLists, setShoppingLists] = useState([]);
  const [selectedListId, setSelectedListId] = useState(null);
  const [newListName, setNewListName] = useState('');
  const [newItemName, setNewItemName] = useState('');
  const [inviteUsername, setInviteUsername] = useState('');
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [editingListId, setEditingListId] = useState(null);
  const [editingListName, setEditingListName] = useState('');
  const [filter, setFilter] = useState('active');
  const [itemFilter, setItemFilter] = useState('all');
  const [theme, setTheme] = useState('light');
  const [language, setLanguage] = useState('cs');

  const translations = {
    cs: {
      loginTitle: 'Nákupní seznam',
      username: 'Uživatelské jméno',
      enterName: 'Zadejte jméno',
      login: 'Přihlásit se',
      logout: 'Odhlásit',
      darkMode: 'Tmavý režim',
      lightMode: 'Světlý režim',
      myLists: 'Moje seznamy',
      newList: 'Nový seznam...',
      filter: 'Filtr:',
      active: 'Aktivní',
      archived: 'Archivované',
      all: 'Vše',
      noActiveLists: 'Žádné aktivní seznamy',
      noArchivedLists: 'Žádné archivované seznamy',
      noLists: 'Žádné seznamy',
      owner: 'Vlastník',
      items: 'položek',
      members: 'členů',
      archivedBadge: 'Archivováno',
      edit: 'Upravit',
      archive: 'Archivovat',
      restore: 'Obnovit',
      delete: 'Smazat',
      leave: 'Odejít',
      selectList: 'Vyberte seznam',
      membersTitle: 'Členové',
      invite: 'Pozvat',
      noMembers: 'Žádní členové',
      remove: 'Odebrat',
      addItem: 'Přidat položku...',
      add: 'Přidat',
      showItems: 'Zobrazit položky:',
      uncompleted: 'Nevyřešené',
      completed: 'Vyřešené',
      emptyList: 'Seznam je prázdný',
      inviteMember: 'Pozvat člena',
      enterUsername: 'Zadejte jméno',
      available: 'Dostupní',
      none: 'Žádní',
      cancel: 'Zrušit',
      confirmDelete: 'Opravdu chcete smazat tento seznam?',
      confirmLeave: 'Opravdu chcete odejít z tohoto seznamu?',
      confirmDeleteItem: 'Smazat tuto položku?',
      userNotExists: 'Uživatel neexistuje.',
      userHasAccess: 'Uživatel už má přístup k seznamu.',
      user: 'Uživatel'
    },
    en: {
      loginTitle: 'Shopping List',
      username: 'Username',
      enterName: 'Enter name',
      login: 'Log in',
      logout: 'Log out',
      darkMode: 'Dark mode',
      lightMode: 'Light mode',
      myLists: 'My lists',
      newList: 'New list...',
      filter: 'Filter:',
      active: 'Active',
      archived: 'Archived',
      all: 'All',
      noActiveLists: 'No active lists',
      noArchivedLists: 'No archived lists',
      noLists: 'No lists',
      owner: 'Owner',
      items: 'items',
      members: 'members',
      archivedBadge: 'Archived',
      edit: 'Edit',
      archive: 'Archive',
      restore: 'Restore',
      delete: 'Delete',
      leave: 'Leave',
      selectList: 'Select a list',
      membersTitle: 'Members',
      invite: 'Invite',
      noMembers: 'No members',
      remove: 'Remove',
      addItem: 'Add item...',
      add: 'Add',
      showItems: 'Show items:',
      uncompleted: 'Uncompleted',
      completed: 'Completed',
      emptyList: 'List is empty',
      inviteMember: 'Invite member',
      enterUsername: 'Enter username',
      available: 'Available',
      none: 'None',
      cancel: 'Cancel',
      confirmDelete: 'Do you really want to delete this list?',
      confirmLeave: 'Do you really want to leave this list?',
      confirmDeleteItem: 'Delete this item?',
      userNotExists: 'User does not exist.',
      userHasAccess: 'User already has access to the list.',
      user: 'User'
    }
  };

  const t = translations[language];

  const handleLogin = (e) => {
    e.preventDefault();
    if (currentUser.trim()) {
      if (!users.includes(currentUser)) {
        setUsers([...users, currentUser]);
      }
      setIsLoggedIn(true);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser('');
    setSelectedListId(null);
  };

  const createList = (e) => {
    e.preventDefault();
    if (newListName.trim()) {
      const newList = {
        id: Date.now(),
        name: newListName,
        owner: currentUser,
        members: [],
        items: [],
        archived: false
      };
      setShoppingLists([...shoppingLists, newList]);
      setNewListName('');
      setSelectedListId(newList.id);
    }
  };

  const deleteList = (listId) => {
    const list = shoppingLists.find(l => l.id === listId);
    if (list && list.owner === currentUser) {
      if (window.confirm(t.confirmDelete)) {
        setShoppingLists(shoppingLists.filter(l => l.id !== listId));
        if (selectedListId === listId) {
          setSelectedListId(null);
        }
      }
    }
  };

  const startEditingList = (listId, currentName) => {
    setEditingListId(listId);
    setEditingListName(currentName);
  };

  const saveListName = () => {
    if (editingListName.trim()) {
      setShoppingLists(shoppingLists.map(list =>
        list.id === editingListId
          ? { ...list, name: editingListName }
          : list
      ));
    }
    setEditingListId(null);
    setEditingListName('');
  };

  const cancelEditingList = () => {
    setEditingListId(null);
    setEditingListName('');
  };

  const toggleArchive = (listId) => {
    const list = shoppingLists.find(l => l.id === listId);
    if (list && list.owner === currentUser) {
      setShoppingLists(shoppingLists.map(l =>
        l.id === listId
          ? { ...l, archived: !l.archived }
          : l
      ));
    }
  };

  const inviteMember = (e) => {
    e.preventDefault();
    if (inviteUsername.trim() && selectedListId) {
      const list = shoppingLists.find(l => l.id === selectedListId);
      if (list && list.owner === currentUser) {
        if (!users.includes(inviteUsername)) {
          alert(t.userNotExists);
          return;
        }
        if (list.members.includes(inviteUsername) || list.owner === inviteUsername) {
          alert(t.userHasAccess);
          return;
        }
        setShoppingLists(shoppingLists.map(l =>
          l.id === selectedListId
            ? { ...l, members: [...l.members, inviteUsername] }
            : l
        ));
        setInviteUsername('');
        setShowInviteModal(false);
      }
    }
  };

  const removeMember = (listId, memberName) => {
    const list = shoppingLists.find(l => l.id === listId);
    if (list && list.owner === currentUser) {
      setShoppingLists(shoppingLists.map(l =>
        l.id === listId
          ? { ...l, members: l.members.filter(m => m !== memberName) }
          : l
      ));
    }
  };

  const leaveList = (listId) => {
    const list = shoppingLists.find(l => l.id === listId);
    if (list && list.members.includes(currentUser)) {
      if (window.confirm(t.confirmLeave)) {
        setShoppingLists(shoppingLists.map(l =>
          l.id === listId
            ? { ...l, members: l.members.filter(m => m !== currentUser) }
            : l
        ));
        if (selectedListId === listId) {
          setSelectedListId(null);
        }
      }
    }
  };

  const addItem = (e) => {
    e.preventDefault();
    if (newItemName.trim() && selectedListId) {
      const newItem = {
        id: Date.now(),
        name: newItemName,
        completed: false
      };
      setShoppingLists(shoppingLists.map(list =>
        list.id === selectedListId
          ? { ...list, items: [...list.items, newItem] }
          : list
      ));
      setNewItemName('');
    }
  };

  const toggleItem = (listId, itemId) => {
    setShoppingLists(shoppingLists.map(list =>
      list.id === listId
        ? {
            ...list,
            items: list.items.map(item =>
              item.id === itemId
                ? { ...item, completed: !item.completed }
                : item
            )
          }
        : list
    ));
  };

  const deleteItem = (listId, itemId) => {
    setShoppingLists(shoppingLists.map(list =>
      list.id === listId
        ? { ...list, items: list.items.filter(item => item.id !== itemId) }
        : list
    ));
  };

  const hasAccess = (list) => {
    return list.owner === currentUser || list.members.includes(currentUser);
  };

  const accessibleLists = shoppingLists
    .filter(hasAccess)
    .filter(list => {
      if (filter === 'active') return !list.archived;
      if (filter === 'archived') return list.archived;
      return true;
    });
    
  const selectedList = shoppingLists.find(list => list.id === selectedListId);
  const isOwner = selectedList && selectedList.owner === currentUser;

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const themeClasses = {
    bg: theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100',
    card: theme === 'dark' ? 'bg-gray-800' : 'bg-white',
    text: theme === 'dark' ? 'text-gray-100' : 'text-gray-800',
    textSecondary: theme === 'dark' ? 'text-gray-400' : 'text-gray-500',
    border: theme === 'dark' ? 'border-gray-700' : 'border-gray-200',
    borderHover: theme === 'dark' ? 'hover:border-blue-400' : 'hover:border-blue-300',
    input: theme === 'dark' ? 'bg-gray-700 border-gray-600 text-gray-100' : 'bg-white border-gray-300',
    filterBg: theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50',
    hover: theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-50',
    selectedBg: theme === 'dark' ? 'bg-blue-900' : 'bg-blue-50',
  };

  if (!isLoggedIn) {
    return (
      <div className={`min-h-screen ${themeClasses.bg} flex items-center justify-center p-4`}>
        <div className={`${themeClasses.card} rounded-lg shadow-lg p-8 w-full max-w-md`}>
          <h1 className={`text-2xl font-bold text-center mb-6 ${themeClasses.text}`}>{t.loginTitle}</h1>
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className={`block text-sm font-medium mb-2 ${themeClasses.text}`}>
                {t.username}
              </label>
              <input
                type="text"
                value={currentUser}
                onChange={(e) => setCurrentUser(e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${themeClasses.input}`}
                placeholder={t.enterName}
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              {t.login}
            </button>
          </form>
          
          <div className="mt-6 flex justify-center gap-4">
            <button
              onClick={() => setLanguage(language === 'cs' ? 'en' : 'cs')}
              className={`text-sm px-4 py-2 ${themeClasses.textSecondary} hover:${themeClasses.text} rounded`}
            >
              {language === 'cs' ? 'English' : 'Čeština'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${themeClasses.bg}`}>
      <header className={`${themeClasses.card} shadow`}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className={`text-xl font-bold ${themeClasses.text}`}>{t.loginTitle}</h1>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded"
            >
              {theme === 'light' ? t.darkMode : t.lightMode}
            </button>
            <span className={themeClasses.text}>{t.user}: {currentUser}</span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded"
            >
              {t.logout}
            </button>
            <button
              onClick={() => setLanguage(language === 'cs' ? 'en' : 'cs')}
              className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded"
            >
              {language === 'cs' ? 'EN' : 'CS'}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className={`${themeClasses.card} rounded-lg shadow p-6`}>
              <h2 className={`text-lg font-bold mb-4 ${themeClasses.text}`}>{t.myLists}</h2>
              
              <form onSubmit={createList} className="mb-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newListName}
                    onChange={(e) => setNewListName(e.target.value)}
                    placeholder={t.newList}
                    className={`flex-1 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 ${themeClasses.input}`}
                  />
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    +
                  </button>
                </div>
              </form>

              <div className={`mb-4 p-3 ${themeClasses.filterBg} rounded`}>
                <p className={`text-sm font-semibold mb-2 ${themeClasses.text}`}>{t.filter}</p>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="filter"
                      value="active"
                      checked={filter === 'active'}
                      onChange={(e) => setFilter(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className={`text-sm ${themeClasses.text}`}>{t.active}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="filter"
                      value="archived"
                      checked={filter === 'archived'}
                      onChange={(e) => setFilter(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className={`text-sm ${themeClasses.text}`}>{t.archived}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="filter"
                      value="all"
                      checked={filter === 'all'}
                      onChange={(e) => setFilter(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className={`text-sm ${themeClasses.text}`}>{t.all}</span>
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                {accessibleLists.length === 0 ? (
                  <p className={`${themeClasses.textSecondary} text-center py-4`}>
                    {filter === 'active' && t.noActiveLists}
                    {filter === 'archived' && t.noArchivedLists}
                    {filter === 'all' && t.noLists}
                  </p>
                ) : (
                  accessibleLists.map(list => (
                    <div
                      key={list.id}
                      className={`p-3 rounded border ${themeClasses.border} ${
                        selectedListId === list.id
                          ? `border-blue-500 ${themeClasses.selectedBg}`
                          : `${themeClasses.borderHover}`
                      } ${list.archived ? 'opacity-60' : ''}`}
                    >
                      {editingListId === list.id ? (
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={editingListName}
                            onChange={(e) => setEditingListName(e.target.value)}
                            className={`flex-1 px-2 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 ${themeClasses.input}`}
                            autoFocus
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') saveListName();
                              if (e.key === 'Escape') cancelEditingList();
                            }}
                          />
                          <button
                            onClick={saveListName}
                            className="text-green-600 hover:bg-green-50 px-2 py-1 rounded"
                          >
                            ✓
                          </button>
                          <button
                            onClick={cancelEditingList}
                            className={`${themeClasses.textSecondary} hover:bg-gray-100 px-2 py-1 rounded`}
                          >
                            ✕
                          </button>
                        </div>
                      ) : (
                        <div className="flex justify-between items-center">
                          <div
                            className="flex-1 cursor-pointer"
                            onClick={() => setSelectedListId(list.id)}
                          >
                            <div className="flex items-center gap-2">
                              <h3 className={`font-semibold ${themeClasses.text}`}>{list.name}</h3>
                              {list.archived && (
                                <span className="text-xs bg-gray-300 text-gray-700 px-2 py-0.5 rounded">
                                  {t.archivedBadge}
                                </span>
                              )}
                            </div>
                            <p className={`text-sm ${themeClasses.textSecondary}`}>
                              {t.owner}: {list.owner}
                            </p>
                            <p className={`text-sm ${themeClasses.textSecondary}`}>
                              {list.items.length} {t.items}, {list.members.length} {t.members}
                            </p>
                          </div>
                          <div className="flex gap-1 flex-col">
                            {list.owner === currentUser ? (
                              <>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    startEditingList(list.id, list.name);
                                  }}
                                  className="text-blue-400 hover:bg-blue-50 px-2 py-1 rounded text-xs"
                                >
                                  {t.edit}
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleArchive(list.id);
                                  }}
                                  className="text-yellow-600 hover:bg-yellow-50 px-2 py-1 rounded text-xs"
                                >
                                  {list.archived ? t.restore : t.archive}
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    deleteList(list.id);
                                  }}
                                  className="text-red-600 hover:bg-red-50 px-2 py-1 rounded text-xs"
                                >
                                  {t.delete}
                                </button>
                              </>
                            ) : (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  leaveList(list.id);
                                }}
                                className="text-orange-600 hover:bg-orange-50 px-2 py-1 rounded text-xs"
                              >
                                {t.leave}
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className={`${themeClasses.card} rounded-lg shadow p-6`}>
              {selectedList && hasAccess(selectedList) ? (
                <>
                  <h2 className={`text-2xl font-bold mb-4 ${themeClasses.text}`}>{selectedList.name}</h2>

                  {isOwner && (
                    <div className={`mb-6 p-4 ${themeClasses.filterBg} rounded`}>
                      <div className="flex justify-between items-center mb-3">
                        <h3 className={`font-semibold ${themeClasses.text}`}>{t.membersTitle}</h3>
                        <button
                          onClick={() => setShowInviteModal(true)}
                          className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                        >
                          {t.invite}
                        </button>
                      </div>
                      {selectedList.members.length === 0 ? (
                        <p className={`text-sm ${themeClasses.textSecondary}`}>{t.noMembers}</p>
                      ) : (
                        <div className="space-y-2">
                          {selectedList.members.map(member => (
                            <div
                              key={member}
                              className={`flex justify-between items-center text-sm ${themeClasses.text}`}
                            >
                              <span>{member}</span>
                              <button
                                onClick={() => removeMember(selectedList.id, member)}
                                className="text-red-600 hover:bg-red-50 px-2 py-1 rounded"
                              >
                                {t.remove}
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <form onSubmit={addItem} className="mb-6">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newItemName}
                        onChange={(e) => setNewItemName(e.target.value)}
                        placeholder={t.addItem}
                        className={`flex-1 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 ${themeClasses.input}`}
                      />
                      <button
                        type="submit"
                        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
                      >
                        {t.add}
                      </button>
                    </div>
                  </form>

                  {selectedList.items.length > 0 && (
                    <div className={`mb-4 p-3 ${themeClasses.filterBg} rounded`}>
                      <p className={`text-sm font-semibold mb-2 ${themeClasses.text}`}>{t.showItems}</p>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="itemFilter"
                            value="all"
                            checked={itemFilter === 'all'}
                            onChange={(e) => setItemFilter(e.target.value)}
                            className="w-4 h-4"
                          />
                          <span className={`text-sm ${themeClasses.text}`}>{t.all} ({selectedList.items.length})</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="itemFilter"
                            value="uncompleted"
                            checked={itemFilter === 'uncompleted'}
                            onChange={(e) => setItemFilter(e.target.value)}
                            className="w-4 h-4"
                          />
                          <span className={`text-sm ${themeClasses.text}`}>{t.uncompleted} ({selectedList.items.filter(i => !i.completed).length})</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="itemFilter"
                            value="completed"
                            checked={itemFilter === 'completed'}
                            onChange={(e) => setItemFilter(e.target.value)}
                            className="w-4 h-4"
                          />
                          <span className={`text-sm ${themeClasses.text}`}>{t.completed} ({selectedList.items.filter(i => i.completed).length})</span>
                        </label>
                      </div>
                    </div>
                  )}

                  {/* Položky */}
                  <div className="space-y-2">
                    {selectedList.items.length === 0 ? (
                      <p className={`${themeClasses.textSecondary} text-center py-8`}>
                        {t.emptyList}
                      </p>
                    ) : (
                      selectedList.items
                        .filter(item => {
                          if (itemFilter === 'completed') return item.completed;
                          if (itemFilter === 'uncompleted') return !item.completed;
                          return true;
                        })
                        .map(item => (
                          <div
                            key={item.id}
                            className={`flex items-center gap-3 p-3 border rounded ${themeClasses.border} ${themeClasses.hover}`}
                          >
                            <input
                              type="checkbox"
                              checked={item.completed}
                              onChange={() => toggleItem(selectedList.id, item.id)}
                              className="w-5 h-5"
                            />
                            <span className={`flex-1 ${item.completed ? `line-through ${themeClasses.textSecondary}` : themeClasses.text}`}>
                              {item.name}
                            </span>
                            <button
                              onClick={() => deleteItem(selectedList.id, item.id)}
                              className="text-red-600 hover:bg-red-50 px-2 py-1 rounded"
                            >
                              {t.delete}
                            </button>
                          </div>
                        ))
                    )}
                  </div>
                </>
              ) : (
                <div className={`text-center py-20 ${themeClasses.textSecondary}`}>
                  {t.selectList}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {showInviteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className={`${themeClasses.card} rounded-lg p-6 w-full max-w-md`}>
            <h3 className={`text-lg font-bold mb-4 ${themeClasses.text}`}>{t.inviteMember}</h3>
            <form onSubmit={inviteMember}>
              <div className="mb-4">
                <label className={`block text-sm font-medium mb-2 ${themeClasses.text}`}>
                  {t.username}
                </label>
                <input
                  type="text"
                  value={inviteUsername}
                  onChange={(e) => setInviteUsername(e.target.value)}
                  placeholder={t.enterUsername}
                  className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 ${themeClasses.input}`}
                  autoFocus
                />
                <p className={`text-xs ${themeClasses.textSecondary} mt-1`}>
                  {t.available}: {users.filter(u => u !== currentUser).join(', ') || t.none}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowInviteModal(false);
                    setInviteUsername('');
                  }}
                  className={`flex-1 px-4 py-2 bg-gray-400 rounded hover:bg-gray-300 ${themeClasses.text}`}
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  {t.invite}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}