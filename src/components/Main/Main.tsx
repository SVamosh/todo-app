
import { useEffect, useState, useRef, useContext } from 'react';
import { Button, List, ListItem, ListItemText, Typography, Modal, Box, TextField } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import CheckIcon from '@mui/icons-material/Check';
import { Clock } from '../Clock/Clock';
import { ThemeContext } from './../../services/ThemeProvider';
import { Note, CompletedTask } from '../../services/interfaces';

const Main = () => {
    const [task, setTask] = useState<string>('');
    const [list, setList] = useState<Note[]>(JSON.parse(localStorage.getItem('tasks') ?? '[]'));
    const [completedTasks, setCompletedTasks] = useState<CompletedTask[]>(JSON.parse(localStorage.getItem('completedHistory') ?? '[]'));
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLInputElement>(null);
    const {theme} = useContext(ThemeContext);

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const addTask = (text: string) => {
        if (text.length !== 0) {
            setList([...list, {isEdit: false, text: text}]);
            setTask('');
        } else {
            alert('вы пробуете добавить пустую заметку');
        }
        if (ref.current !== null) {
            ref.current.value = '';
        }
    }

    const deleteTask = (index: number) => {
        let copy = [...list];
        copy.splice(index, 1);
        setList(copy);
    }

    const editStart = (index: number) => {
        const copy = [...list];
        copy[index].isEdit = true;
        setList(copy);
    }

    const editEnd = (index: number) => {
        const copy = [...list];
        copy[index].isEdit = false;
        setList(copy);
    }

    const editSave = (index: number, event: React.ChangeEvent<HTMLInputElement>) => {
        const copy = [...list];
        copy[index].text = event.target.value;
        setList(copy);
    }

    const moveToCompleted = (index: number) => {
        setCompletedTasks([...completedTasks, {isEdit: true, text: list[index].text, date: getDate()}]);
        let copy = [...list];
        copy.splice(index, 1);
        setList(copy);
    }

    const clearCompletedList = () => {
        localStorage.removeItem('completedHistory');
        setCompletedTasks([]);
    }

    useEffect(() => {
        localStorage.setItem('completedHistory', JSON.stringify(completedTasks));
    }, [completedTasks]);

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(list));
    }, [list]);

    let completedHistory: CompletedTask[] = [];
    const completedNotes = localStorage.getItem('completedHistory');

    if (completedNotes !== null) {
        completedHistory = JSON.parse(completedNotes);
    }

    const getDate = () => {
        const date = new Date();
        const day = date.getDate();
        const month = ['Января', 'Февраля', 'Марта', 'Апреля', 'Мая', 'Июня', 'Июля', 'Августа', 'Сентября', 'Октября', 'Ноября', 'Декабря'][date.getMonth()];
        const year = date.getFullYear();

        return `${day} ${month} ${year} года`;
    }

    const completed = (completedHistory !== null) && completedHistory.map(({text, date}, index) => {
        return (
            <li key ={index}>
                {date} - {text}
            </li>
        );
    });

    const todoList = list.map((item, index) => {
        return (
                <ListItem key={index} className="flex flex-col">
                    <ListItemText primary={item.text} className="self-start"
                     secondary={<Typography style={{ color: '#FF7F50'}}>{getDate()}</Typography>} />

                    <div className="flex">
                        <Button onClick={() => deleteTask(index)}>
                            <DeleteIcon color="error" />
                        </Button>
                        <Button onClick={item.isEdit ? () => editEnd(index) : () => editStart(index)}
                         sx={{color: 'red'}}>
                            {item.isEdit 
                            ? 'SAVE'
                            : <EditIcon color="error" />}
                        </Button>
                        <Button onClick={() => moveToCompleted(index)}>
                            <CheckIcon color="success" />
                        </Button>
                    </div>
                    {(item.isEdit) 
                        && <input className="border border-primary rounded-lg w-64 text-lg text-black"
                        onChange={(event) => editSave(index, event)} defaultValue={list[index].text} autoFocus />}
                </ListItem>
        );
    });

    const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '60%',
        bgcolor: 'background.paper',
        border: '2px solid #000',
        boxShadow: 24,
        p: 4,
    };

    return (
        <main className="mt-[50px]">
            <div className="wrapper flex flex-col sm: flex-row">
                <Clock /> 
                <h2>
                    СПИСОК ДЕЛ
                </h2>

                <div className="flex justify-between flex-col lg:flex-row">
                    <List className="flex flex-col w-full max-w-[360px] bg-transparent">
                        {todoList}
                    </List>

                    <div className="flex flex-col">
                        <Box
                            component="form"
                            sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
                            noValidate
                            autoComplete="off"
                        >
                            <div> 
                                <TextField
                                    inputRef={ref}
                                    label="введите текст записи" color="warning" focused
                                    sx={{
                                        '& .MuiInputBase-inputMultiline': {
                                            color: theme === 'light' ? '#000000' : '#FFFFFF',
                                            fontWeight: 'bold',
                                        }
                                      }}
                                    id="outlined-multiline-static"
                                    multiline
                                    rows={4}
                                    onChange={(event) => setTask(event.target.value)}
                                />
                            </div>
                        </Box>
                        <div className="flex flex-col justify-center">
                            <Button color="warning" className="w-[200px] self-center"
                             onClick={() => addTask(task)}>
                                ДОБАВИТЬ ЗАПИСЬ
                            </Button>

                            <Button color="warning" className="w-[200px] self-center"
                             onClick={handleOpen}>
                                ОТКРЫТЬ СПИСОК ВЫПОЛНЕННЫХ ДЕЛ
                            </Button>
                        </div>
                        <Modal
                            open={open}
                            onClose={handleClose}
                            aria-labelledby="modal-modal-title"
                            aria-describedby="modal-modal-description"
                        >
                        <Box sx={style}>
                            <Typography id="modal-modal-title" variant="h6" component="h2">
                                LIST OF COMPLETED TASKS
                            </Typography>
                            <ul>
                                {completed}
                            </ul>
                            <Button color="warning" onClick={clearCompletedList}>ОЧИСТИТЬ СПИСОК ВЫПОЛНЕННЫХ ДЕЛ</Button>
                        </Box>
                        </Modal>
                    </div>
                </div>
            </div>
        </main>
    );
}

export { Main };